import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  AlertCircle,
  ArrowLeft,
  Clock3,
  Mail,
  ShieldCheck,
} from "lucide-react";

import AuthLayout from "../components/layout/AuthLayout";
import Button from "../components/common/Button";
import Input from "../components/common/Input";
import { useAuthStore } from "../store/authStore";

const OTP_LENGTH = 6;
const OTP_EXPIRY_MS = 5 * 60 * 1000;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function createOtp() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function maskEmail(email) {
  const [localPart = "", domain = ""] = email.split("@");
  if (!domain) return email;
  if (localPart.length <= 2) return `${localPart[0] || "*"}*@${domain}`;
  return `${localPart.slice(0, 2)}${"*".repeat(
    Math.min(localPart.length - 2, 5)
  )}@${domain}`;
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const loginWithEmail = useAuthStore((state) => state.loginWithEmail);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [otpDigits, setOtpDigits] = useState(Array(OTP_LENGTH).fill(""));
  const [generatedOtp, setGeneratedOtp] = useState("");
  const [otpExpiresAt, setOtpExpiresAt] = useState(null);
  const [otpError, setOtpError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [now, setNow] = useState(() => Date.now());

  const otpRefs = useRef([]);

  // If a verified session already exists, go straight to the dashboard.
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/dashboard", { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Keep a small timer ticking while the OTP screen is visible.
  useEffect(() => {
    if (step !== "otp" || !otpExpiresAt) return undefined;

    const intervalId = window.setInterval(() => {
      setNow(Date.now());
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [step, otpExpiresAt]);

  const remainingMs = otpExpiresAt ? Math.max(0, otpExpiresAt - now) : 0;
  const isExpired = step === "otp" && otpExpiresAt !== null && remainingMs === 0;
  const otpValue = otpDigits.join("");

  function resetOtpInputs() {
    setOtpDigits(Array(OTP_LENGTH).fill(""));
    setOtpError("");
  }

  function focusOtp(index) {
    const input = otpRefs.current[index];
    if (input) input.focus();
  }

  async function handleEmailSubmit(event) {
    event.preventDefault();
    setEmailError("");

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setEmailError("Email address is required.");
      return;
    }
    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setEmailError("Enter a valid email address.");
      return;
    }

    setIsSending(true);
    // Simulate a short request delay for the demo flow.
    await new Promise((resolve) => setTimeout(resolve, 700));

    const nextOtp = createOtp();
    setEmail(normalizedEmail);
    setGeneratedOtp(nextOtp);
    setOtpExpiresAt(Date.now() + OTP_EXPIRY_MS);
    setNow(Date.now());
    resetOtpInputs();
    setStep("otp");
    setIsSending(false);

    toast.success("Demo OTP generated.");
    // Focus the first OTP box after the screen switches.
    window.setTimeout(() => focusOtp(0), 0);
  }

  function handleOtpChange(index, value) {
    const digit = value.replace(/\D/g, "").slice(-1);
    setOtpDigits((current) => {
      const next = [...current];
      next[index] = digit;
      return next;
    });
    if (otpError) setOtpError("");
    if (digit && index < OTP_LENGTH - 1) {
      focusOtp(index + 1);
    }
  }

  function handleOtpKeyDown(index, event) {
    if (event.key === "Backspace" && !otpDigits[index] && index > 0) {
      focusOtp(index - 1);
    }
    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusOtp(index - 1);
    }
    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault();
      focusOtp(index + 1);
    }
  }

  function handleOtpPaste(event) {
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);

    if (!pasted) return;
    event.preventDefault();

    const nextDigits = Array(OTP_LENGTH)
      .fill("")
      .map((_, index) => pasted[index] || "");
    setOtpDigits(nextDigits);
    setOtpError("");

    const nextFocusIndex = Math.min(pasted.length, OTP_LENGTH - 1);
    focusOtp(nextFocusIndex);
  }

  async function handleResendOtp() {
    setIsSending(true);
    setOtpError("");
    await new Promise((resolve) => setTimeout(resolve, 500));

    const nextOtp = createOtp();
    setGeneratedOtp(nextOtp);
    setOtpExpiresAt(Date.now() + OTP_EXPIRY_MS);
    setNow(Date.now());
    resetOtpInputs();
    setIsSending(false);
    toast.success("A new demo OTP was generated.");
    focusOtp(0);
  }

  async function handleVerifySubmit(event) {
    event.preventDefault();
    setOtpError("");

    if (otpValue.length !== OTP_LENGTH) {
      setOtpError("Enter the 6-digit OTP to continue.");
      return;
    }

    if (!otpExpiresAt || Date.now() > otpExpiresAt) {
      setOtpError("This OTP has expired. Please resend a new OTP.");
      return;
    }

    if (otpValue !== generatedOtp) {
      setOtpError("Incorrect OTP. Please check the code and try again.");
      return;
    }

    setIsVerifying(true);
    await new Promise((resolve) => setTimeout(resolve, 600));

    loginWithEmail(email);
    toast.success("Email verified successfully.");

    const destination = location.state?.from || "/dashboard";
    navigate(destination, { replace: true });
  }

  function handleChangeEmail() {
    setStep("email");
    setGeneratedOtp("");
    setOtpExpiresAt(null);
    resetOtpInputs();
    setIsSending(false);
    setIsVerifying(false);
  }

  return (
    <AuthLayout
      title={step === "email" ? "Sign in to PulseChat" : "Verify your email"}
      subtitle={
        step === "email"
          ? "Enter your email address to continue with a demo verification code."
          : `We generated a demo 6-digit code for ${maskEmail(email)}.`
      }
    >
      {step === "email" ? (
        <form onSubmit={handleEmailSubmit} className="space-y-5" noValidate>
          <Input
            label="Email address"
            type="email"
            name="email"
            placeholder="you@example.com"
            icon={Mail}
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              if (emailError) setEmailError("");
            }}
            error={emailError}
            autoComplete="email"
            autoFocus
          />

          <Button
            type="submit"
            fullWidth
            loading={isSending}
            loadingText="Continuing..."
          >
            Continue
          </Button>

          <p className="text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
            Demo login only. No real email is sent and no password is required.
          </p>
        </form>
      ) : (
        <form onSubmit={handleVerifySubmit} className="space-y-5" noValidate>
          <div className="rounded-xl border border-indigo-100 bg-indigo-50/70 p-4 dark:border-indigo-500/20 dark:bg-indigo-500/10">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-indigo-600/10 text-indigo-600 dark:text-indigo-300">
                <ShieldCheck size={18} />
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-slate-900 dark:text-white">
                  Demo verification code
                </p>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  Use this code to verify{" "}
                  <span className="font-medium text-slate-900 dark:text-white">
                    {email}
                  </span>
                  .
                </p>
                <p className="mt-2 text-2xl font-bold tracking-[0.28em] text-indigo-700 dark:text-indigo-300">
                  {generatedOtp}
                </p>
              </div>
            </div>
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
              Enter 6-digit OTP
            </label>
            <div className="grid grid-cols-6 gap-2 sm:gap-3">
              {otpDigits.map((digit, index) => (
                <input
                  key={index}
                  ref={(element) => {
                    otpRefs.current[index] = element;
                  }}
                  type="text"
                  inputMode="numeric"
                  autoComplete={index === 0 ? "one-time-code" : "off"}
                  pattern="[0-9]*"
                  maxLength={1}
                  value={digit}
                  onChange={(event) =>
                    handleOtpChange(index, event.target.value)
                  }
                  onKeyDown={(event) => handleOtpKeyDown(index, event)}
                  onPaste={index === 0 ? handleOtpPaste : undefined}
                  aria-label={`OTP digit ${index + 1}`}
                  className={`h-12 w-full rounded-lg border bg-white text-center text-lg font-semibold text-slate-900 transition focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-white sm:h-13 ${
                    otpError
                      ? "border-red-500 focus:border-red-500 focus:ring-red-500"
                      : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600"
                  }`}
                />
              ))}
            </div>
            {otpError ? (
              <p className="mt-2 flex items-start gap-2 text-sm text-red-600 dark:text-red-400">
                <AlertCircle size={16} className="mt-0.5 shrink-0" />
                <span>{otpError}</span>
              </p>
            ) : (
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                For this demo, the OTP is shown above.
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 px-3 py-2.5 text-sm dark:bg-slate-800/70">
            <div
              className={`flex items-center gap-2 ${
                isExpired
                  ? "text-red-600 dark:text-red-400"
                  : "text-slate-600 dark:text-slate-300"
              }`}
            >
              <Clock3 size={16} />
              <span>
                {isExpired
                  ? "Code expired"
                  : `Code expires in ${formatTime(remainingMs)}`}
              </span>
            </div>

            <button
              type="button"
              onClick={handleResendOtp}
              disabled={isSending || isVerifying}
              className="font-semibold text-indigo-600 transition hover:text-indigo-500 disabled:cursor-not-allowed disabled:opacity-60 dark:text-indigo-400"
            >
              {isSending ? "Resending..." : "Resend OTP"}
            </button>
          </div>

          <Button
            type="submit"
            fullWidth
            loading={isVerifying}
            loadingText="Verifying..."
          >
            Verify & Continue
          </Button>

          <button
            type="button"
            onClick={handleChangeEmail}
            className="flex w-full items-center justify-center gap-2 text-sm font-medium text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
          >
            <ArrowLeft size={16} />
            Change email address
          </button>
        </form>
      )}
    </AuthLayout>
  );
}

export default Login;
