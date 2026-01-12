import api, { setAuthToken } from "./api";

export const loginUser = async (email, password) => {
  const res = await api.get("/forums");

  const token = res.data.token;

  localStorage.setItem("token", token);
  setAuthToken(token);

  return res.data;
};
