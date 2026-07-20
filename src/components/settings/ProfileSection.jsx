import React from "react";
import FormSection from "./FormSection";
import TextField from "../ui/TextField";
import { useProfileForm } from "../../hooks/useProfileForm";

export default function ProfileSection({ initialValues, onSave }) {
  const { values, errors, handleChange, handleBlur, handleSubmit, status } = useProfileForm(
    initialValues,
    onSave
  );

  return (
    <FormSection title="Profile" description="This information may be visible to other people.">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <TextField
          label="Full name"
          name="name"
          value={values.name}
          onChange={handleChange("name")}
          onBlur={handleBlur("name")}
          error={errors.name}
          required
          autoComplete="name"
        />

        <TextField
          label="Email"
          name="email"
          type="email"
          value={values.email}
          onChange={handleChange("email")}
          onBlur={handleBlur("email")}
          error={errors.email}
          required
          autoComplete="email"
        />

        <TextField
          label="Bio"
          name="bio"
          as="textarea"
          value={values.bio}
          onChange={handleChange("bio")}
          onBlur={handleBlur("bio")}
          error={errors.bio}
          hint={`${values.bio.length}/280 characters`}
          maxLength={280}
        />

        <div className="flex items-center gap-3 pt-2">
          <button
            type="submit"
            disabled={status === "saving"}
            className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white
              hover:bg-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500
              focus:ring-offset-2 disabled:opacity-60"
          >
            {status === "saving" ? "Saving..." : "Save changes"}
          </button>
          {status === "saved" && (
            <span role="status" className="text-sm text-green-600">
              Saved.
            </span>
          )}
          {status === "error" && (
            <span role="alert" className="text-sm text-red-600">
              Something went wrong. Try again.
            </span>
          )}
        </div>
      </form>
    </FormSection>
  );
}
