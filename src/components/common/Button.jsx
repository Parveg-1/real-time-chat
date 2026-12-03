import Loader from "./Loader";

// Button is a reusable button used across the whole application.
// Props let the parent component change how it looks and what it does.
function Button({
  children,                 // Text or icons shown inside the button.
  type = "button",          // "button", "submit", or "reset".
  variant = "primary",      // Controls the color style.
  size = "md",              // Controls the padding and text size.
  fullWidth = false,        // Makes the button stretch across its container.
  loading = false,          // Shows a spinner and disables the button.
  loadingText = "Please wait...",
  disabled = false,         // Prevents the button from being clicked.
  onClick,                  // Function that runs when the button is clicked.
  className = "",           // Extra Tailwind classes from the parent.
  ...rest                   // Any other normal button attributes.
}) {
  // Shared classes used by every button.
  const baseClasses =
    "inline-flex items-center justify-center gap-2 rounded-lg font-medium transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60 dark:focus:ring-offset-gray-900";

  // Each variant has its own background and text colors.
  const variantClasses = {
    primary:
      "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500",
    secondary:
      "bg-gray-100 text-gray-800 hover:bg-gray-200 focus:ring-gray-400 dark:bg-gray-700 dark:text-gray-100 dark:hover:bg-gray-600",
    outline:
      "border border-gray-300 bg-transparent text-gray-700 hover:bg-gray-50 focus:ring-indigo-500 dark:border-gray-600 dark:text-gray-200 dark:hover:bg-gray-800",
    danger:
      "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
    ghost:
      "bg-transparent text-gray-600 hover:bg-gray-100 focus:ring-gray-400 dark:text-gray-300 dark:hover:bg-gray-800",
  };

  // Each size changes padding and text size.
  const sizeClasses = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      aria-busy={loading}
      className={`${baseClasses} ${
        variantClasses[variant] || variantClasses.primary
      } ${sizeClasses[size] || sizeClasses.md} ${
        fullWidth ? "w-full" : ""
      } ${className}`}
      {...rest}
    >
      {/* While loading, the button shows a spinner instead of its normal label. */}
      {loading ? (
        <>
          <Loader size="sm" />
          <span>{loadingText}</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}

export default Button;
