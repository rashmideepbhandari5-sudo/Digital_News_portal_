import { useEffect, useState } from "react";

// Front-end only accounts, kept in localStorage. Passwords are salted and hashed (SHA-256).
// ponytail: no server, so this is not real security. Move to a backend before real users.
const USERS_KEY = "dnp_users";
const USER_KEY = "dnp_session";
const listeners = new Set();

function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

let current = load(USER_KEY, null); // { name, email } or null

function setCurrent(user) {
  current = user;
  if (user) save(USER_KEY, user);
  else localStorage.removeItem(USER_KEY);
  listeners.forEach((fn) => fn(user));
}

async function hash(password, salt) {
  const bytes = new TextEncoder().encode(salt + password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

const clean = (email) => email.trim().toLowerCase();

export async function register({ name, email, phone, password }) {
  const users = load(USERS_KEY, []);
  const address = clean(email);
  if (users.some((u) => u.email === address)) {
    return { ok: false, error: "An account with this email already exists. Try signing in." };
  }
  const salt = crypto.randomUUID();
  users.push({ name: name.trim(), email: address, phone: phone.trim(), salt, hash: await hash(password, salt) });
  if (!save(USERS_KEY, users)) return { ok: false, error: "Could not save your account. Browser storage is full or blocked." };
  setCurrent({ name: name.trim(), email: address });
  return { ok: true };
}

export async function signIn(email, password) {
  const user = load(USERS_KEY, []).find((u) => u.email === clean(email));
  if (!user || user.hash !== (await hash(password, user.salt))) {
    return { ok: false, error: "Incorrect email or password." };
  }
  setCurrent({ name: user.name, email: user.email });
  return { ok: true };
}

export function hasAccount(email) {
  return load(USERS_KEY, []).some((u) => u.email === clean(email));
}

export async function resetPassword(email, password) {
  const users = load(USERS_KEY, []);
  const user = users.find((u) => u.email === clean(email));
  if (!user) return { ok: false, error: "No account uses this email." };
  user.salt = crypto.randomUUID();
  user.hash = await hash(password, user.salt);
  return save(USERS_KEY, users) ? { ok: true } : { ok: false, error: "Could not save the new password." };
}

export function signOut() {
  setCurrent(null);
}

export function useUser() {
  const [user, setUser] = useState(current);
  useEffect(() => {
    listeners.add(setUser);
    return () => listeners.delete(setUser);
  }, []);
  return user;
}
