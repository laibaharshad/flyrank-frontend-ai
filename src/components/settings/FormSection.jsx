import React from "react";

/**
 * The recurring settings-page pattern (GitHub, Stripe, etc.): a short
 * title + description explaining *why* this section exists, next to the
 * actual controls. Stacks to a single column on small screens.
 */
export default function FormSection({ title, description, children, footer }) {
  return (
    <section className="border-b border-slate-200 py-8 first:pt-0 last:border-b-0">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
          <h2 className="text-base font-semibold text-slate-900">{title}</h2>
          {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
        </div>
        <div className="md:col-span-2 space-y-4">
          {children}
          {footer && <div className="pt-2">{footer}</div>}
        </div>
      </div>
    </section>
  );
}
