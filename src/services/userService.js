import api from "./api";

const getAllUsers = async () => {
  const response = await api.get("/users");
  return response.data;
};

const getUserById = async (id) => {
  const response = await api.get(`/users/${id}`);
  return response.data;
};

const userService = {
  getAllUsers,
  getUserById,
};

export default userService;