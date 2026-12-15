import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { JSDOM } from "jsdom";

// Build a small browser-like environment before React is imported.
const dom = new JSDOM("<!doctype html><html><body></body></html>", {
  url: "http://localhost/login",
  pretendToBeVisual: true,
});

globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.navigator = dom.window.navigator;
globalThis.localStorage = dom.window.localStorage;
globalThis.HTMLElement = dom.window.HTMLElement;
globalThis.Element = dom.window.Element;
globalThis.Node = dom.window.Node;
globalThis.Event = dom.window.Event;
globalThis.MouseEvent = dom.window.MouseEvent;
globalThis.getComputedStyle = dom.window.getComputedStyle;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

// tsx compiles JSX with the classic runtime, which expects a global React.
globalThis.React = await import("react");

window.matchMedia = () => ({
  matches: false,
  addEventListener: () => {},
  removeEventListener: () => {},
});

const { createElement } = await import("react");
const { act, fireEvent, render, screen, waitFor, cleanup } = await import(
  "@testing-library/react"
);
const { MemoryRouter } = await import("react-router-dom");
const App = (await import("../src/App.jsx")).default;
const { useAuthStore } = await import("../src/store/authStore.js");

function renderApp(route = "/login") {
  return render(createElement(MemoryRouter, { initialEntries: [route] }, createElement(App)));
}

function enterEmail(email) {
  fireEvent.change(screen.getByLabelText("Email address"), {
    target: { value: email },
  });
  fireEvent.click(screen.getByRole("button", { name: "Continue" }));
}

function findOtpFromDisplay() {
  // The demo OTP is shown in its own element with wide letter spacing.
  const candidates = [...document.querySelectorAll("p")].filter((node) =>
    /^\d{6}$/.test(node.textContent.trim())
  );
  assert.equal(candidates.length, 1, "Expected exactly one displayed demo OTP");
  return candidates[0].textContent.trim();
}

function enterOtp(otp) {
  const inputs = screen.getAllByLabelText(/OTP digit/);
  assert.equal(inputs.length, 6);
  inputs.forEach((input, index) => {
    fireEvent.change(input, { target: { value: otp[index] } });
  });
}

beforeEach(() => {
  cleanup();
  localStorage.clear();
  useAuthStore.setState({ user: null, isAuthenticated: false });
  act(() => {
    useAuthStore.persist.clearStorage();
  });
});

test("email entry -> OTP generation -> verification -> dashboard -> refresh -> logout", async () => {
  renderApp();

  // 1. Login screen
  assert.ok(screen.getAllByText("PulseChat").length > 0);
  assert.ok(screen.getByRole("button", { name: "Continue" }));

  // 2. Email is validated, then the OTP screen appears.
  enterEmail("not-an-email");
  assert.ok(await screen.findByText("Enter a valid email address."));

  enterEmail("pulse@example.com");
  const otp = await waitFor(() => findOtpFromDisplay());
  assert.match(otp, /^\d{6}$/);
  assert.ok(screen.getAllByText(/pulse@example\.com/).length > 0);
  assert.ok(screen.getByRole("button", { name: "Verify & Continue" }));
  assert.ok(screen.getByRole("button", { name: "Resend OTP" }));

  // 3. Incorrect OTP shows an error and does not sign in.
  enterOtp(otp === "000000" ? "111111" : "000000");
  fireEvent.click(screen.getByRole("button", { name: "Verify & Continue" }));
  assert.ok(await screen.findByText(/Incorrect OTP/));
  assert.equal(useAuthStore.getState().isAuthenticated, false);

  // 4. Correct OTP signs in and goes directly to the dashboard.
  enterOtp(otp);
  fireEvent.click(screen.getByRole("button", { name: "Verify & Continue" }));
  await waitFor(() => {
    assert.equal(useAuthStore.getState().isAuthenticated, true);
  });
  assert.ok(await screen.findByRole("button", { name: "Log out" }));
  assert.equal(useAuthStore.getState().user.email, "pulse@example.com");

  // 5. Refresh persistence: a new app render keeps the verified session.
  cleanup();
  renderApp();
  assert.ok(await screen.findByRole("button", { name: "Log out" }));

  // 6. Existing sidebar logout returns to login and clears the session.
  fireEvent.click(screen.getByRole("button", { name: "Log out" }));
  assert.ok(await screen.findByRole("button", { name: "Continue" }));
  assert.equal(useAuthStore.getState().isAuthenticated, false);
});

test("resend generates a new demo OTP and expired codes are rejected", async () => {
  const realNow = Date.now;
  const realRandom = Math.random;

  try {
    Math.random = () => 0.5; // Generates 550000.
    const start = realNow();
    Date.now = () => start;

    renderApp();
    enterEmail("expiry@example.com");
    const firstOtp = await waitFor(() => findOtpFromDisplay());
    assert.equal(firstOtp, "550000");

    // Move past the 5 minute expiry window.
    Date.now = () => start + 5 * 60 * 1000 + 1000;
    enterOtp(firstOtp);
    fireEvent.click(screen.getByRole("button", { name: "Verify & Continue" }));
    assert.ok(await screen.findByText(/OTP has expired/));

    // Resending generates a new code; the exact digits are random.
    Math.random = () => 0.25; // Generates 325000 if called.
    fireEvent.click(screen.getByRole("button", { name: "Resend OTP" }));
    const secondOtp = await waitFor(() => {
      assert.notEqual(findOtpFromDisplay(), firstOtp);
      return findOtpFromDisplay();
    });
    assert.match(secondOtp, /^\d{6}$/);
    assert.equal(useAuthStore.getState().isAuthenticated, false);
  } finally {
    Date.now = realNow;
    Math.random = realRandom;
  }
});

test("unverified users cannot access the dashboard", async () => {
  renderApp("/dashboard");

  assert.ok(await screen.findByRole("button", { name: "Continue" }));
  assert.equal(useAuthStore.getState().isAuthenticated, false);
});
