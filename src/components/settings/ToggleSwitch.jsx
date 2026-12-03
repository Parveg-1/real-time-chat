import { useId } from "react";

// ToggleSwitch is a small on/off control used on the settings page.
function ToggleSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}) {
  // A unique id connects the button to its label and description.
  const id = useId();
  const labelId = `${id}-label`;
  const descriptionId = `${id}-description`;

  return (
    <div className="flex items-start justify-between gap-4 py-3.5">
      <div className="min-w-0">
        <p
          id={labelId}
          className="text-sm font-semibold text-slate-800 dark:text-slate-100"
        >
          {label}
        </p>
        {description && (
          <p
            id={descriptionId}
            className="mt-0.5 text-xs leading-relaxed text-slate-500 dark:text-slate-400"
          >
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={labelId}
        aria-describedby={description ? descriptionId : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={`relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:focus:ring-offset-slate-900 ${
          checked ? "bg-indigo-600" : "bg-slate-300 dark:bg-slate-600"
        }`}
      >
        <span
          className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}

export default ToggleSwitch;
