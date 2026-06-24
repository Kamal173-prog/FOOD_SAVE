import {
  MapContainer,
  TileLayer,
  Marker,
  Popup
} from "react-leaflet";

import { useEffect, useState } from "react";

const DonationMap = ({ donations }) => {

  const [userLocation, setUserLocation] =
    useState(null);

  useEffect(() => {

    navigator.geolocation.getCurrentPosition(
      (position) => {

        setUserLocation([
          position.coords.latitude,
          position.coords.longitude
        ]);

      }
    );

  }, []);
  const calculateDistance = (
  lat1,
  lon1,
  lat2,
  lon2
) => {

  const R = 6371;

  const dLat =
    (lat2 - lat1) * Math.PI / 180;

  const dLon =
    (lon2 - lon1) * Math.PI / 180;

  const a =
    Math.sin(dLat / 2) *
      Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c =
    2 *
    Math.atan2(
      Math.sqrt(a),
      Math.sqrt(1 - a)
    );

  return (R * c).toFixed(2);
};
  return (
    <MapContainer
      center={[20.2961, 85.8245]}
      zoom={12}
      style={{
        height: "500px",
        width: "100%",
      }}
    >

      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {userLocation && (
        <Marker position={userLocation}>
          <Popup>
            Your Current Location
          </Popup>
        </Marker>
      )}

      {donations.map((donation) => (
        <Marker
          key={donation.id}
          position={[
            donation.latitude,
            donation.longitude
          ]}
        >
          <Popup>

  <strong>
    {donation.foodItems}
  </strong>

  <br />

  Quantity:
  {donation.quantity}

  <br />

  {donation.pickupAddress}

  <br />

  {userLocation && (
    <>
      Distance:
      {
        calculateDistance(
          userLocation[0],
          userLocation[1],
          donation.latitude,
          donation.longitude
        )
      } km

      <br />
    </>
  )}

  <br />

  <a
    href={`https://www.google.com/maps?q=${donation.latitude},${donation.longitude}`}
    target="_blank"
    rel="noreferrer"
  >
    Navigate
  </a>

</Popup>
        </Marker>
      ))}

    </MapContainer>
  );
};

export default DonationMap;