import React from "react";
import SettingsPage from "./components/settings/SettingsPage";

// Fake network delay so you can see the "Saving..." / disabled states.
const fakeSave = (payload) =>
  new Promise((resolve) => setTimeout(() => resolve(payload), 800));

export default function App() {
  return (
    <SettingsPage
      profile={{
        name: "Laiba Arshad",
        email: "laiba@example.com",
        bio: "Software engineering student, building frontend features with AI as a partner.",
      }}
      notificationsEnabled={true}
      onSaveProfile={fakeSave}
      onChangePassword={fakeSave}
      onSaveNotifications={fakeSave}
    />
  );
}
