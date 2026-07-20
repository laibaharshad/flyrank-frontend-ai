import React from "react";
import FormSection from "./FormSection";
import TextField from "../ui/TextField";
import { usePasswordForm } from "../../hooks/usePasswordForm";

export default function PasswordSection({ onSave }) {
  const { values, errors, handleChange, handleBlur, handleSubmit, status } =
    usePasswordForm(onSave);

  return (
    <FormSection
      title="Password"
      description="Choose a password that's at least 8 characters, with one number and one uppercase letter."
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <TextField
          label="Current password"
          name="currentPassword"
          type="password"
          value={values.currentPassword}
          onChange={handleChange("currentPassword")}
          onBlur={handleBlur("currentPassword")}
          error={errors.currentPassword}
          required
          autoComplete="current-password"
        />

        <TextField
          label="New password"
          name="newPassword"
          type="password"
          value={values.newPassword}
          onChange={handleChange("newPassword")}
          onBlur={handleBlur("newPassword")}
          error={errors.newPassword}
          required
          autoComplete="new-password"
        />

        <TextField
          label="Confirm new password"
          name="confirmPassword"
          type="password"
          value={values.confirmPassword}
          onChange={handleChange("confirmPassword")}
          onBlur={handleBlur("confirmPassword")}
          error={errors.confirmPassword}
          required
          autoComplete="new-password"
        />

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={status === "saving"}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white
              hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500
              focus:ring-offset-2 disabled:opacity-60"
          >
            {status === "saving" ? "Updating..." : "Update password"}
          </button>
          {status === "saved" && (
            <span role="status" className="text-sm text-green-600">
              Password updated.
            </span>
          )}
          {status === "error" && (
            <span role="alert" className="text-sm text-red-600">
              Could not update password. Try again.
            </span>
          )}
        </div>
      </form>
    </FormSection>
  );
}
