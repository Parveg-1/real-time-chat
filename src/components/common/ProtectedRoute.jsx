import { Navigate, useLocation } from "react-router-dom";

import { useAuthStore } from "../../store/authStore";

// ProtectedRoute guards pages that require the user to be signed in.
// It reads isAuthenticated from the auth store with a selector.
function ProtectedRoute({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const location = useLocation();

  if (!isAuthenticated) {
    // Send the user to the login page.
    // The current path is saved so it can be used after signing in later.
    // replace keeps the protected page out of the browser history.
    return (
      <Navigate to="/login" replace state={{ from: location.pathname }} />
    );
  }

  // If the user is signed in, show the protected page.
  return children;
}

export default ProtectedRoute;
