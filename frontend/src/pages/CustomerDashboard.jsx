import { useNavigate } from "react-router-dom";

function CustomerDashboard() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "30px",
      }}
    >
      <h1>🚛 TowNow Customer Dashboard</h1>

      <h2>Welcome 👋</h2>

      <div
        style={{
          marginTop: "30px",
          display: "grid",
          gap: "20px",
          maxWidth: "400px",
        }}
      >
        <button
          style={{
            padding: "15px",
            fontSize: "18px",
            cursor: "pointer",
          }}
        >
          📍 Request Tow Truck
        </button>
<button
  onClick={() => navigate("/myrequests")}
  style={{
    padding: "15px",
    fontSize: "18px",
    cursor: "pointer",
  }}
>
  📜 My Requests
</button>

 <button
  onClick={() => navigate("/profile")}
  style={{
    padding: "15px",
    fontSize: "18px",
    cursor: "pointer",
  }}
>
  👤 Profile
</button>

        <button
          onClick={logout}
          style={{
            padding: "15px",
            fontSize: "18px",
            background: "red",
            color: "white",
            border: "none",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}

export default CustomerDashboard;