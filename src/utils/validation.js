// Pure validation functions.
// No React here on purpose: these should be testable with plain
// `expect(validateEmail(...)).toBe(...)` calls, no rendering needed.

export function validateName(name) {
  if (!name.trim()) return "Name is required.";
  if (name.trim().length < 2) return "Name must be at least 2 characters.";
  if (name.trim().length > 60) return "Name must be under 60 characters.";
  return "";
}

export function validateEmail(email) {
  if (!email.trim()) return "Email is required.";
  // Simple, deliberately not over-engineered: catches the common typo
  // cases (no @, no domain) without pretending to fully validate RFC 5322.
  const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!pattern.test(email.trim())) return "Enter a valid email address.";
  return "";
}

export function validateBio(bio) {
  if (bio.length > 280) return "Bio must be 280 characters or fewer.";
  return "";
}

export function validatePassword(password) {
  if (!password) return "Password is required.";
  if (password.length < 8) return "Password must be at least 8 characters.";
  if (!/[0-9]/.test(password)) return "Password must include at least one number.";
  if (!/[A-Z]/.test(password)) return "Password must include at least one uppercase letter.";
  return "";
}

export function validatePasswordMatch(password, confirmPassword) {
  if (!confirmPassword) return "Please confirm your new password.";
  if (password !== confirmPassword) return "Passwords do not match.";
  return "";
}

export function validateCurrentPassword(currentPassword) {
  if (!currentPassword) return "Current password is required.";
  return "";
}
