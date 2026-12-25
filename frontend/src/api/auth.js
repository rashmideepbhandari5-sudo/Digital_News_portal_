import { api } from "./client";
export function registerUser(details) {
  return api("/auth/register", { method: "POST", body: details });
}


export function loginUser(credentials) {
  return api("/auth/login", { method: "POST", body: credentials });
}

export function logoutUser() {
  return api("/auth/logout", { method: "POST" });
}
export function getCurrentUser() {
  return api("/auth/me");
}

export function createPost(values){
   return api("/auth/write", { method: "POST", body: values });

}
