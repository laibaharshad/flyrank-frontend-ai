import React, { useState } from "react";
import FormSection from "./FormSection";
import ToggleSwitch from "../ui/ToggleSwitch";

export default function NotificationsSection({ initialEnabled, onSave }) {
  const [enabled, setEnabled] = useState(initialEnabled);
  const [status, setStatus] = useState("idle");

  const handleChange = async (next) => {
    setEnabled(next); // optimistic update — the toggle should feel instant
    setStatus("saving");
    try {
      await onSave(next);
      setStatus("saved");
    } catch (err) {
      setEnabled(!next); // roll back if the save actually failed
      setStatus("error");
    }
  };

  return (
    <FormSection
      title="Email notifications"
      description="Get emailed about account activity and security alerts."
    >
      <ToggleSwitch
        label="Email notifications"
        description="Turn off to stop all non-essential emails."
        checked={enabled}
        onChange={handleChange}
      />
      {status === "error" && (
        <p role="alert" className="text-sm text-red-600">
          Couldn't save that. Please try again.
        </p>
      )}
    </FormSection>
  );
}
