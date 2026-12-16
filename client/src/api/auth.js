import api from "./axios";

export const loginApi = async (credentials) => {
  const { data } = await api.post("/auth/login", credentials);
  return data;
};

export const registerApi = async (payload) => {
  const { data } = await api.post("/auth/register", payload);
  return data;
};

export const getProfileApi = async () => {
  const { data } = await api.get("/auth/profile");
  return data;
};

export const updateProfileApi = async (payload) => {
  const { data } = await api.put("/auth/profile", payload);
  return data;
};
