import React from "react";
import ProfileSection from "./ProfileSection";
import PasswordSection from "./PasswordSection";
import NotificationsSection from "./NotificationsSection";

/**
 * SettingsPage only wires sections together and provides the save
 * callbacks. It doesn't know about form state, validation, or the
 * password rules — that's what makes it easy to reorder, remove, or
 * add a section (like 2FA) without touching the sections it isn't about.
 */
export default function SettingsPage({
  profile = { name: "", email: "", bio: "" },
  notificationsEnabled = true,
  onSaveProfile = async () => {},
  onChangePassword = async () => {},
  onSaveNotifications = async () => {},
}) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
        <header className="mb-8">
          <h1 className="text-2xl font-semibold text-slate-900">Settings</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your profile, password, and notification preferences.
          </p>
        </header>

        <div className="rounded-lg bg-white shadow-sm ring-1 ring-slate-200 px-6">
          <ProfileSection initialValues={profile} onSave={onSaveProfile} />
          <PasswordSection onSave={onChangePassword} />
          <NotificationsSection
            initialEnabled={notificationsEnabled}
            onSave={onSaveNotifications}
          />
        </div>
      </div>
    </main>
  );
}
