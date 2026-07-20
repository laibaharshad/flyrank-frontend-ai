import React, { useId } from "react";

/**
 * One field, one contract: label is linked to the input via htmlFor/id,
 * errors are linked via aria-describedby, and aria-invalid is set whenever
 * there's an error. Every section on the page reuses this instead of
 * hand-rolling label/input pairs.
 *
 * `as="textarea"` renders a <textarea> with the same label/error wiring.
 */
export default function TextField({
  label,
  name,
  type = "text",
  as = "input",
  value,
  onChange,
  onBlur,
  error,
  hint,
  required = false,
  maxLength,
  autoComplete,
}) {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error && errorId, hint && hintId].filter(Boolean).join(" ") || undefined;

  const sharedProps = {
    id,
    name,
    value,
    onChange,
    onBlur,
    required,
    maxLength,
    autoComplete,
    "aria-invalid": Boolean(error),
    "aria-describedby": describedBy,
    className: `w-full rounded-md border px-3 py-2 text-sm text-slate-900 shadow-sm
      placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-offset-1
      ${error
        ? "border-red-400 focus:ring-red-400"
        : "border-slate-300 focus:ring-indigo-500 focus:border-indigo-500"
      }`,
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 mb-1">
        {label}
        {required && <span className="text-red-500"> *</span>}
      </label>

      {as === "textarea" ? (
        <textarea rows={4} {...sharedProps} />
      ) : (
        <input type={type} {...sharedProps} />
      )}

      {hint && !error && (
        <p id={hintId} className="mt-1 text-xs text-slate-500">
          {hint}
        </p>
      )}

      {error && (
        <p id={errorId} role="alert" className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
