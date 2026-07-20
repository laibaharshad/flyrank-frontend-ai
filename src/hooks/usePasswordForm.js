import { useState, useCallback } from "react";
import {
  validateCurrentPassword,
  validatePassword,
  validatePasswordMatch,
} from "../utils/validation";

const initialValues = { currentPassword: "", newPassword: "", confirmPassword: "" };

export function usePasswordForm(onSave) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [status, setStatus] = useState("idle");

  const validateField = useCallback((field, allValues) => {
    if (field === "currentPassword") return validateCurrentPassword(allValues.currentPassword);
    if (field === "newPassword") return validatePassword(allValues.newPassword);
    if (field === "confirmPassword")
      return validatePasswordMatch(allValues.newPassword, allValues.confirmPassword);
    return "";
  }, []);

  const handleChange = useCallback(
    (field) => (e) => {
      const value = e.target.value;
      setValues((prev) => {
        const next = { ...prev, [field]: value };
        // If newPassword changes after confirmPassword was already touched,
        // re-check the match so a stale "passwords match" error doesn't linger.
        if (touched[field]) {
          setErrors((prevErrors) => ({ ...prevErrors, [field]: validateField(field, next) }));
        }
        if (field === "newPassword" && touched.confirmPassword) {
          setErrors((prevErrors) => ({
            ...prevErrors,
            confirmPassword: validateField("confirmPassword", next),
          }));
        }
        return next;
      });
    },
    [touched, validateField]
  );

  const handleBlur = useCallback(
    (field) => () => {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setErrors((prev) => ({ ...prev, [field]: validateField(field, values) }));
    },
    [values, validateField]
  );

  const validateAll = useCallback(() => {
    const fields = ["currentPassword", "newPassword", "confirmPassword"];
    const nextErrors = {};
    fields.forEach((field) => {
      nextErrors[field] = validateField(field, values);
    });
    setErrors(nextErrors);
    setTouched({ currentPassword: true, newPassword: true, confirmPassword: true });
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
        setValues(initialValues);
        setTouched({});
      } catch (err) {
        setStatus("error");
      }
    },
    [values, validateAll, onSave]
  );

  return { values, errors, touched, status, handleChange, handleBlur, handleSubmit };
}
