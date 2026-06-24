import api from "./api";

const getDashboardStats = async () => {
  const response = await api.get(
    "/admin/dashboard"
  );

  return response.data;
};

const adminService = {
  getDashboardStats,
};

export default adminService;