import { useState } from "react";

/**
 * SettingsForm
 * ------------
 * A user settings form with three sections: Profile, Password, Preferences.
 *
 * VALIDATION STRATEGY (read this before you change anything):
 * 1. Each field has its own "rule" function that returns an error string, or "" if valid.
 * 2. We validate a field on BLUR (when the user leaves it), not on every keystroke.
 *    Why: validating on every keystroke means a user sees "Email is invalid" while
 *    they're still halfway through typing it. That's annoying, not helpful.
 * 3. We validate everything again on SUBMIT, in case the user never blurred a field
 *    (e.g. they filled the form top to bottom then hit Enter without tabbing out).
 * 4. Errors are stored in one object: { fieldName: "error message" }.
 *    An empty string for a field means "no error, this field is fine."
 */

const initialValues = {
  fullName: "",
  email: "",
  bio: "",
  password: "",
  confirmPassword: "",
  emailNotifications: true,
};

// --- Validation rules -------------------------------------------------
// Each function takes the current form values and returns an error string.
// Keeping these separate from the JSX makes them easy to read, test, and reuse.

function validateFullName(values) {
  const value = values.fullName.trim();
  if (!value) return "Full name is required.";
  if (value.length < 2) return "Full name must be at least 2 characters.";
  return "";
}

function validateEmail(values) {
  const value = values.email.trim();
  if (!value) return "Email is required.";
  // Simple, readable email check. Not RFC-perfect, but good enough for a UI form —
  // the backend should always re-validate emails server-side too.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(value)) return "Enter a valid email address.";
  return "";
}

function validateBio(values) {
  if (values.bio.length > 160) return "Bio must be 160 characters or fewer.";
  return "";
}

function validatePassword(values) {
  // Password is optional: only validate it if the user is trying to change it.
  if (!values.password) return "";
  if (values.password.length < 8) return "Password must be at least 8 characters.";
  if (!/\d/.test(values.password)) return "Password must include at least one number.";
  return "";
}

function validateConfirmPassword(values) {
  if (!values.password && !values.confirmPassword) return "";
  if (values.password !== values.confirmPassword) return "Passwords do not match.";
  return "";
}

// Map of field name -> validator function. This lets us loop over fields
// instead of writing the same "call validator, store result" logic five times.
const validators = {
  fullName: validateFullName,
  email: validateEmail,
  bio: validateBio,
  password: validatePassword,
  confirmPassword: validateConfirmPassword,
};

function validateAll(values) {
  const errors = {};
  for (const field of Object.keys(validators)) {
    errors[field] = validators[field](values);
  }
  return errors;
}

function hasAnyError(errors) {
  return Object.values(errors).some((message) => message !== "");
}

export default function SettingsForm() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  // "touched" tracks which fields the user has interacted with, so we don't
  // show a red error under a field the user hasn't even reached yet.
  const [touched, setTouched] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null); // null | "success"

  function handleChange(event) {
    const { name, value, type, checked } = event.target;
    const nextValue = type === "checkbox" ? checked : value;

    const nextValues = { ...values, [name]: nextValue };
    setValues(nextValues);

    // If this field (or a field that depends on it) was already touched,
    // re-validate live so the error clears as soon as it's fixed.
    if (touched[name]) {
      setErrors((prev) => ({ ...prev, [name]: validators[name](nextValues) }));
    }
    // Password and confirmPassword depend on each other, so changing one
    // should re-check the other if it's already been touched.
    if (name === "password" && touched.confirmPassword) {
      setErrors((prev) => ({ ...prev, confirmPassword: validateConfirmPassword(nextValues) }));
    }
    if (name === "confirmPassword" && touched.password) {
      setErrors((prev) => ({ ...prev, password: validatePassword(nextValues) }));
    }
  }

  function handleBlur(event) {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validators[name](values) }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const allErrors = validateAll(values);
    setErrors(allErrors);
    setTouched({
      fullName: true,
      email: true,
      bio: true,
      password: true,
      confirmPassword: true,
    });

    if (hasAnyError(allErrors)) {
      setSubmitStatus(null);
      return;
    }

    // In a real app this is where you'd call your API.
    // We just simulate success so the form is demonstrable on its own.
    console.log("Settings saved:", values);
    setSubmitStatus("success");
    setValues((prev) => ({ ...prev, password: "", confirmPassword: "" }));
  }

  // Small helper so the JSX below stays readable instead of repeating
  // the same conditional classNames five times.
  function fieldClasses(name) {
    const base =
      "w-full rounded-md border bg-white px-3 py-2 text-sm text-slate-900 shadow-sm outline-none transition focus:ring-2 focus:ring-offset-0";
    const showError = touched[name] && errors[name];
    return showError
      ? `${base} border-red-400 focus:border-red-500 focus:ring-red-100`
      : `${base} border-slate-300 focus:border-slate-500 focus:ring-slate-100`;
  }

  return (
    <div className="min-h-full w-full bg-slate-50 px-4 py-10">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mx-auto w-full max-w-lg rounded-lg border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="mb-6">
          <h1 className="text-lg font-semibold text-slate-900">Account settings</h1>
          <p className="mt-1 text-sm text-slate-500">
            Update your profile, change your password, or adjust preferences.
          </p>
        </div>

        {submitStatus === "success" && (
          <div
            role="status"
            className="mb-6 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-800"
          >
            Settings saved.
          </div>
        )}

        {/* --- Profile section --- */}
        <fieldset className="mb-8">
          <legend className="mb-4 text-sm font-medium text-slate-900">Profile</legend>

          <div className="mb-4">
            <label htmlFor="fullName" className="mb-1 block text-sm font-medium text-slate-700">
              Full name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              value={values.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              className={fieldClasses("fullName")}
              aria-invalid={Boolean(touched.fullName && errors.fullName)}
              aria-describedby="fullName-error"
            />
            {touched.fullName && errors.fullName && (
              <p id="fullName-error" className="mt-1 text-xs text-red-600">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-slate-700">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
              className={fieldClasses("email")}
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby="email-error"
            />
            {touched.email && errors.email && (
              <p id="email-error" className="mt-1 text-xs text-red-600">
                {errors.email}
              </p>
            )}
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label htmlFor="bio" className="block text-sm font-medium text-slate-700">
                Bio
              </label>
              <span className="text-xs text-slate-400">{values.bio.length}/160</span>
            </div>
            <textarea
              id="bio"
              name="bio"
              rows={3}
              value={values.bio}
              onChange={handleChange}
              onBlur={handleBlur}
              className={fieldClasses("bio")}
              aria-invalid={Boolean(touched.bio && errors.bio)}
              aria-describedby="bio-error"
            />
            {touched.bio && errors.bio && (
              <p id="bio-error" className="mt-1 text-xs text-red-600">
                {errors.bio}
              </p>
            )}
          </div>
        </fieldset>

        {/* --- Password section --- */}
        <fieldset className="mb-8">
          <legend className="mb-1 text-sm font-medium text-slate-900">Change password</legend>
          <p className="mb-4 text-xs text-slate-500">Leave blank to keep your current password.</p>

          <div className="mb-4">
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-slate-700">
              New password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
              className={fieldClasses("password")}
              aria-invalid={Boolean(touched.password && errors.password)}
              aria-describedby="password-error"
            />
            {touched.password && errors.password && (
              <p id="password-error" className="mt-1 text-xs text-red-600">
                {errors.password}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="confirmPassword"
              className="mb-1 block text-sm font-medium text-slate-700"
            >
              Confirm new password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={values.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              className={fieldClasses("confirmPassword")}
              aria-invalid={Boolean(touched.confirmPassword && errors.confirmPassword)}
              aria-describedby="confirmPassword-error"
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <p id="confirmPassword-error" className="mt-1 text-xs text-red-600">
                {errors.confirmPassword}
              </p>
            )}
          </div>
        </fieldset>

        {/* --- Preferences section --- */}
        <fieldset className="mb-8">
          <legend className="mb-4 text-sm font-medium text-slate-900">Preferences</legend>

          <label htmlFor="emailNotifications" className="flex items-center gap-2 text-sm text-slate-700">
            <input
              id="emailNotifications"
              name="emailNotifications"
              type="checkbox"
              checked={values.emailNotifications}
              onChange={handleChange}
              className="h-4 w-4 rounded border-slate-300 text-slate-900 focus:ring-slate-400"
            />
            Email me about account activity
          </label>
        </fieldset>

        <button
          type="submit"
          className="w-full rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
        >
          Save changes
        </button>
      </form>
    </div>
  );
}