import api from "./api";

const claimDonation = async (data) => {
  const response = await api.post(
    "/pickups",
    data
  );

  return response.data;
};

const getVolunteerPickups = async (
  volunteerId
) => {
  const response = await api.get(
    `/pickups/volunteer/${volunteerId}`
  );

  return response.data;
};

const updatePickupStatus = async (
  pickupId,
  status
) => {
  const response = await api.put(
    `/pickups/${pickupId}/status?status=${status}`
  );

  return response.data;
};

const pickupService = {
  claimDonation,
  getVolunteerPickups,
  updatePickupStatus,
};

export default pickupService;