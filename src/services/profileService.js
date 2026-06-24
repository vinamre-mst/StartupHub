import API from "../api/axios.js";

const getProfile = async (token) => {
  const response = await API.get("/profiles/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

const updateProfile = async (profileData, token) => {
  const response = await API.post("/profiles", profileData, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return response.data;
};

export { getProfile, updateProfile };