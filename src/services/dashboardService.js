import donationService from "./donationService";
import pickupService from "./pickupService";

const getDashboardStats = async (
  user
) => {

  let donations = [];
  let pickups = [];

  if (user.role === "DONOR") {

    donations =
      await donationService
        .getDonationsByDonor(
          user.id
        );

  }

  if (
    user.role === "VOLUNTEER" ||
    user.role === "NGO"
  ) {

    pickups =
      await pickupService
        .getVolunteerPickups(
          user.id
        );

  }

  return {
    donations,
    pickups,
  };
};

const dashboardService = {
  getDashboardStats,
};

export default dashboardService;