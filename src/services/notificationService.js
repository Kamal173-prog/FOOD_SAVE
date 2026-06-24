import api from "./api";

const getUserNotifications = async (
  userId
) => {
  const response = await api.get(
    `/notifications/user/${userId}`
  );

  return response.data;
};

const markAsRead = async (
  notificationId
) => {
  const response = await api.put(
    `/notifications/${notificationId}/read`
  );

  return response.data;
};

const notificationService = {
  getUserNotifications,
  markAsRead,
};

export default notificationService;