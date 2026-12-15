import { Navigate, Route, Routes } from "react-router-dom";

import ProtectedRoute from "./components/common/ProtectedRoute";
import ThemeController from "./components/layout/ThemeController";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

// App defines all application routes.
// BrowserRouter is placed in main.jsx, so this component only decides
// which page to show for each URL.
function App() {
  return (
    <>
      {/* Keeps the html element in sync with the saved theme. */}
      <ThemeController />

      <Routes>
        {/* Visiting the root URL opens the login page. */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* Authentication page (email OTP demo) */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Navigate to="/login" replace />} />

        {/*
          The dashboard is protected: signed-out users are redirected to /login.
          The real three-column dashboard will be built in Step 9.
        */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        {/* Status reuses the dashboard shell so navigation and dialogs remain available. */}
        <Route
          path="/status"
          element={
            <ProtectedRoute>
              <Dashboard view="status" />
            </ProtectedRoute>
          }
        />

        {/* Pulse AI also reuses the dashboard shell for consistent navigation. */}
        <Route
          path="/assistant"
          element={
            <ProtectedRoute>
              <Dashboard view="assistant" />
            </ProtectedRoute>
          }
        />

        {/* Account pages */}
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        <Route
          path="/settings"
          element={
            <ProtectedRoute>
              <Settings />
            </ProtectedRoute>
          }
        />

        {/* Any unknown URL goes back to the login page. */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

export default App;
