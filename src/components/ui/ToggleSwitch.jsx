import React, { useId } from "react";

/**
 * Accessible switch: a <button role="switch"> with aria-checked, operable
 * by keyboard (Enter/Space work natively on <button>) and screen-reader
 * friendly. A styled <div onClick> would need all of this re-implemented
 * by hand, so we start from the right element.
 */
export default function ToggleSwitch({ label, description, checked, onChange }) {
  const id = useId();

  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <span id={id} className="block text-sm font-medium text-slate-700">
          {label}
        </span>
        {description && <p className="text-xs text-slate-500 mt-0.5">{description}</p>}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-labelledby={id}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors
          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-1
          ${checked ? "bg-indigo-600" : "bg-slate-300"}`}
      >
        <span
          className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform
            ${checked ? "translate-x-6" : "translate-x-1"}`}
        />
      </button>
    </div>
  );
}
