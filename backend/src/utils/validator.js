const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[\p{L}\s'-]+$/u;
const PHONE_REGEX = /^\d{10}$/;

export function validateRegister(body) {
  const { name, email, phone, password, confirm } = body ?? {};

  // 1. Check required string types
  if (typeof name !== "string" || typeof email !== "string" ||typeof phone !== "string" ||typeof password !== "string"
  ) {
    return "Name, email, phone and password are required";
  }

  // 2. Name checks (min 2 chars, letters/spaces/hyphens/apostrophes only)
  const cleanName = name.trim();
  if (cleanName.length < 2) {
    return "Name must be at least 2 characters";
  }
  if (cleanName.length > 60) {
    return "Name must be at most 60 characters";
  }
  if (!NAME_REGEX.test(cleanName)) {
    return "Name cannot contain numbers or special symbols";
  }

  // 3. Email check
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }

  // 4. Phone check (exact 10 digits)
  if (!PHONE_REGEX.test(phone.trim())) {
    return "Phone number must be exactly 10 digits";
  }

  // 5. Password length & complexity criteria
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  if (!/[A-Z]/.test(password)) {
    return "Password must include at least one uppercase letter";
  }
  if (!/[a-z]/.test(password)) {
    return "Password must include at least one lowercase letter";
  }
  if (!/\d/.test(password)) {
    return "Password must include at least one number";
  }

  // 6. Confirm password check (if sent in body)
  if (confirm !== undefined && confirm !== password) {
    return "Passwords do not match";
  }

  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}
