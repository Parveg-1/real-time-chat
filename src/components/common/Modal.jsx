import { useEffect, useId } from "react";
import { X } from "lucide-react";

// Modal is a reusable popup dialog.
// It closes when the user clicks the X button, clicks the dark backdrop,
// or presses the Escape key.
function Modal({
  isOpen,                 // true shows the modal, false hides it.
  onClose,                // Function called when the user wants to close it.
  title,                  // Heading shown at the top.
  children,               // Main content of the modal.
  footer,                 // Optional area at the bottom, usually for buttons.
  size = "md",            // Controls the maximum width.
}) {
  // A unique id connects the modal to its title for screen readers.
  const titleId = useId();

  // useEffect runs when the modal opens or closes.
  // It adds keyboard and scroll behavior while the modal is open.
  useEffect(() => {
    // Do nothing when the modal is closed.
    if (!isOpen) return;

    // Close the modal when Escape is pressed.
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    // Prevent the page behind the modal from scrolling.
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Cleanup runs when the modal closes or the component is removed.
    // It removes the listener and restores normal page scrolling.
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  // Conditional rendering: if the modal is closed, render nothing.
  if (!isOpen) return null;

  // Different maximum widths for different modal content.
  const sizeClasses = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-2xl",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Dark background. Clicking it closes the modal. */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* The actual modal box. Clicking inside it does not close the modal. */}
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        className={`relative flex max-h-[90vh] w-full flex-col overflow-hidden rounded-xl bg-white shadow-xl dark:bg-gray-800 ${
          sizeClasses[size] || sizeClasses.md
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 dark:border-gray-700">
          {title && (
            <h2
              id={titleId}
              className="text-lg font-semibold text-gray-900 dark:text-white"
            >
              {title}
            </h2>
          )}

          <button
            type="button"
            onClick={onClose}
            className="ml-auto rounded-lg p-1.5 text-gray-500 transition hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-gray-200"
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Content can scroll if it is taller than the screen. */}
        <div className="overflow-y-auto px-5 py-4">{children}</div>

        {/* Footer is optional. */}
        {footer && (
          <div className="border-t border-gray-200 px-5 py-4 dark:border-gray-700">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}

export default Modal;
