import api from "./api";

const createDonation = async (donationData) => {
  const response = await api.post(
    "/donations",
    donationData
  );

  return response.data;
};

const getAllDonations = async () => {
  const response = await api.get(
    "/donations"
  );

  return response.data;
};

const getDonationById = async (id) => {
  const response = await api.get(
    `/donations/${id}`
  );

  return response.data;
};

const getDonationsByDonor = async (
  donorId
) => {
  const response = await api.get(
    `/donations/donor/${donorId}`
  );

  return response.data;
};

const getDonationsByStatus = async (
  status
) => {
  const response = await api.get(
    `/donations/status/${status}`
  );

  return response.data;
};


const donationService = {
  createDonation,
  getAllDonations,
  getDonationsByDonor,
  getDonationsByStatus,
  getDonationById,
};

export default donationService;