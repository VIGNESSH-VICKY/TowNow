import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
function RequestTow() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    vehicleType: "Car",
    problemType: "Breakdown",
    pickupLocation: "",
    destinationLocation: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await API.post(
        "/request/create",
        {
          vehicleType: formData.vehicleType,
          problemType: formData.problemType,
          pickupLocation: {
            address: formData.pickupLocation,
            latitude: 13.0418,
            longitude: 80.2337,
          },
          destinationLocation: {
            address: formData.destinationLocation,
            latitude: 13.0108,
            longitude: 80.2206,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/customer");
    } catch (err) {
      alert(err.response?.data?.message || "Request Failed");
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>🚛 Request Tow</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          display: "grid",
          gap: "15px",
          maxWidth: "400px",
        }}
      >
        <select
          name="vehicleType"
          onChange={handleChange}
        >
          <option>Car</option>
          <option>Bike</option>
          <option>Truck</option>
        </select>

        <select
          name="problemType"
          onChange={handleChange}
        >
          <option>Breakdown</option>
          <option>Accident</option>
          <option>Puncture</option>
        </select>

        <input
          name="pickupLocation"
          placeholder="Pickup Location"
          onChange={handleChange}
          required
        />

        <input
          name="destinationLocation"
          placeholder="Destination"
          onChange={handleChange}
          required
        />

        <button type="submit">
          Request Tow Truck
        </button>
      </form>
    </div>
  );
}

export default RequestTow;