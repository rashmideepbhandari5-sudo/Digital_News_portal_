const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[\p{L}\s'-]+$/u;

/**
 * This function validates the registration form fields and returns an object containing any validation errors.
 */

export function validate({ name = "", email = "", phone = "", password = "", confirm = "" }) {
  const errors = {};

  const cleanName = name.trim();
  if (cleanName.length < 2) {
    errors.name = "Enter your name.";
  } else if (!NAME_REGEX.test(cleanName)) {
    errors.name = "Name cannot contain numbers or special symbols.";
  }

  const cleanEmail = email.trim();
  if (!cleanEmail) {
    errors.email = "Enter your email address.";
  } else if (!EMAIL.test(cleanEmail)) {
    errors.email = "Enter a valid email address.";
  }

  const cleanPhone = phone.trim();
  const digits = cleanPhone.replace(/\D/g, "").length;
  if (!cleanPhone) {
    errors.phone = "Enter your phone number.";
  } else if (!/^[\d\s()-]+$/.test(cleanPhone) || digits !== 10) {
    errors.phone = "Enter a valid 10-digit phone number.";
  }

  if (password.length < 8) {
    errors.password = "Use at least 8 characters.";
  } else if (!/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password)) {
    errors.password = "Include uppercase, lowercase, and at least one number.";
  }

  if (!confirm) {
    errors.confirm = "Please confirm your password.";
  } else if (confirm !== password) {
    errors.confirm = "Passwords do not match.";
  }

  return errors;
}
