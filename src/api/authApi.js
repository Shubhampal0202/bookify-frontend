import api from "./axios";

export async function signup(formData) {
  const response = await api.post("/user/signup", formData);
  return response.data;
}
export async function login(formData) {
  const response = await api.post("/user/signin", formData);
  return response.data;
}
export async function userLogout() {
  const res = await api.post("/user/logout");
  return res.data;
}

export async function getAuth() {
  const res = await api.get("/user/me");
  return res.data;
}
