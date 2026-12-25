const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const NAME_REGEX = /^[\p{L}\p{M}\s'-]+$/u;
const PHONE_REGEX = /^\+?\d{7,15}$/;

export function validateName(name) {
  if (typeof name !== "string" || !name.trim()) return "Name is required";
  const cleanName = name.trim();
  if (cleanName.length < 2 || cleanName.length > 60) {
    return "Name must be 2 to 60 characters";
  }
  if (!NAME_REGEX.test(cleanName)) {
    return "Name cannot contain numbers or special symbols";
  }
  return null;
}

export function validateEmail(email) {
  if (typeof email !== "string" || !EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  return null;
}

export function validatePhone(phone) {
  if (typeof phone !== "string" || !PHONE_REGEX.test(phone.trim())) {
    return "Phone must be 7 to 15 digits";
  }
  return null;
}

export function validateRegister(body) {
  const { name, email, password, confirm } = body ?? {};

  const required = [name, email, password];
  if (required.some((v) => typeof v !== "string" || !v.trim())) {
    return "Name, email and password are required";
  }

  const fieldError =
    validateName(name) ||
    validateEmail(email) ||
    (body.phone ? validatePhone(body.phone) : null);
  if (fieldError) {
    return fieldError;
  }

  const passwordError = validatePassword(password);
  if (passwordError) {
    return passwordError;
  }
  if (confirm !== undefined && confirm !== password) {
    return "Passwords do not match";
  }

  return null;
}

export function validatePassword(password) {
  if (typeof password !== "string") {
    return "Password is required";
  }
  if (password.length < 8 || password.length > 72) {
    return "Password must be 8 to 72 characters";
  }
  if (
    !/[A-Z]/.test(password) ||
    !/[a-z]/.test(password) ||
    !/\d/.test(password)
  ) {
    return "Password must include an uppercase letter, a lowercase letter and a number";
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
