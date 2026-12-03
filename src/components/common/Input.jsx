import { forwardRef, useId } from "react";

// Input is a reusable text input with a label, optional icon,
// optional content on the right side (like a show password button),
// and space for error or helper text.
//
// forwardRef lets another component (for example React Hook Form)
// connect a ref directly to the real <input> element.
const Input = forwardRef(function Input(
  {
    label,
    type = "text",
    placeholder = "",
    error = "",
    helperText = "",
    icon: Icon,          // An optional icon component, such as Mail from lucide-react.
    endAdornment,       // Optional content on the right side of the input.
    className = "",     // Extra Tailwind classes for the input itself.
    ...rest             // All normal input attributes (name, value, onChange, etc.).
  },
  ref
) {
  // useId creates a unique id so the label can be connected to the input.
  // The id can also be passed in manually through props.
  const generatedId = useId();
  const inputId = rest.id || generatedId;

  return (
    <div className="w-full">
      {/* The label points to the input using htmlFor and id. */}
      {label && (
        <label
          htmlFor={inputId}
          className="mb-1.5 block text-sm font-medium text-gray-700 dark:text-gray-300"
        >
          {label}
        </label>
      )}

      <div className="relative">
        {/* Optional left icon. pointer-events-none means it cannot be clicked. */}
        {Icon && (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
            <Icon size={18} />
          </span>
        )}

        <input
          ref={ref}
          id={inputId}
          type={type}
          placeholder={placeholder}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : undefined}
          className={`w-full rounded-lg border bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder-gray-400 transition focus:outline-none focus:ring-2 dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 ${
            error
              ? "border-red-500 focus:border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:border-indigo-500 focus:ring-indigo-500 dark:border-gray-600"
          } ${Icon ? "pl-10" : ""} ${
            endAdornment ? "pr-11" : ""
          } ${className}`}
          {...rest}
        />

        {/* Optional right-side content, such as a show/hide password button. */}
        {endAdornment && (
          <span className="absolute inset-y-0 right-0 flex items-center pr-3">
            {endAdornment}
          </span>
        )}
      </div>

      {/* Show an error message first. Otherwise show helper text if provided. */}
      {error ? (
        <p
          id={`${inputId}-error`}
          className="mt-1.5 text-sm text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      ) : (
        helperText && (
          <p className="mt-1.5 text-sm text-gray-500 dark:text-gray-400">
            {helperText}
          </p>
        )
      )}
    </div>
  );
});

export default Input;
