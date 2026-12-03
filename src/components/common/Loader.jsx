// Loader is a small reusable spinner.
// It can be used on its own or inside other components like Button.
function Loader({
  size = "md",
  text = "",
  fullScreen = false,
  className = "",
}) {
  // Different sizes for different places in the UI.
  const sizeClasses = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-[3px]",
    lg: "h-12 w-12 border-4",
  };

  // The spinner inherits the current text color because of border-current.
  // That means a white button gets a white spinner automatically.
  const spinner = (
    <div
      role="status"
      aria-label="Loading"
      className={`animate-spin rounded-full border-current border-t-transparent ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
    />
  );

  const content = (
    <div className="flex flex-col items-center justify-center gap-3">
      {spinner}

      {/* The text is optional, so it only appears when a value is passed. */}
      {text && (
        <p className="text-sm text-gray-500 dark:text-gray-400">{text}</p>
      )}
    </div>
  );

  // fullScreen covers the whole page, which is useful while loading a page.
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-gray-900/80">
        {content}
      </div>
    );
  }

  return content;
}

export default Loader;
