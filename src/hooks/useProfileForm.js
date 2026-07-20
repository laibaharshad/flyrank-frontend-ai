import { useState, useCallback } from "react";
import { validateName, validateEmail, validateBio } from "../utils/validation";

const FIELD_VALIDATORS = {
  name: validateName,
  email: validateEmail,
  bio: validateBio,
};

/**
 * Owns state, validation, and submit behavior for the profile form.
 * The component that uses this hook only renders — it never decides
 * what counts as a valid email or bio.
 */
export function useProfileForm(initialValues, onSave) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle"); // idle | saving | saved | error

  const validateField = useCallback((field, value) => {
    return FIELD_VALIDATORS[field] ? FIELD_VALIDATORS[field](value) : "";
  }, []);

  const handleChange = useCallback(
    (field) => (e) => {
      const value = e.target.value;
      setValues((prev) => ({ ...prev, [field]: value }));
      // Only re-validate on change once the field has been touched,
      // so we don't yell "required" at someone before they've typed anything.
      if (touched[field]) {
        setErrors((prev) => ({ ...prev, [field]: validateField(field, value) }));
      }
    },
    [touched, validateField]
  );

  const handleBlur = useCallback(
    (field) => () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => ({ ...prev, [field]: validateField(field, values[field]) }));
    },
    [values, validateField]
  );

  const validateAll = useCallback(() => {
    const nextErrors = {};
    Object.keys(FIELD_VALIDATORS).forEach((field) => {
      nextErrors[field] = validateField(field, values[field]);
    });
    setErrors(nextErrors);
    setTouched({ name: true, email: true, bio: true });
    return Object.values(nextErrors).every((msg) => !msg);
  }, [values, validateField]);

  const handleSubmit = useCallback(
    async (e) => {
      e.preventDefault();
      if (!validateAll()) return;
      setStatus("saving");
      try {
        await onSave(values);
        setStatus("saved");
      } catch (err) {
        setStatus("error");
      }
    },
    [values, validateAll, onSave]
  );

  return { values, errors, touched, status, handleChange, handleBlur, handleSubmit };
}
