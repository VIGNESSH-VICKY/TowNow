import { useEffect, useState } from "react";
import API from "../services/api";

function MyRequests() {
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/request/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRequests(res.data.requests);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>📜 My Requests</h1>

      {requests.length === 0 ? (
        <h3>No Requests Found</h3>
      ) : (
        requests.map((request) => (
          <div
            key={request._id}
            style={{
              border: "1px solid #ddd",
              padding: "20px",
              marginTop: "15px",
              borderRadius: "10px",
            }}
          >
            <h3>{request.vehicleType}</h3>

            <p>
              <b>Problem:</b> {request.problemType}
            </p>

            <p>
              <b>Pickup:</b> {request.pickupLocation.address}
            </p>

            <p>
              <b>Destination:</b>{" "}
              {request.destinationLocation.address}
            </p>

            <p>
              <b>Status:</b> {request.status}
            </p>
          </div>
        ))
      )}
    </div>
  );
}

export default MyRequests;