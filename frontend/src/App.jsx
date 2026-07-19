import { Routes, Route, Link } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CustomerDashboard from "./pages/CustomerDashboard";
import DriverDashboard from "./pages/DriverDashboard";
import RequestTow from "./pages/RequestTow";
import MyRequests from "./pages/MyRequests";
import Profile from "./pages/Profile";

function App() {
  return (
    <>
      <nav
        style={{
          padding: "20px",
          display: "flex",
          gap: "20px",
          background: "#0f172a",
        }}
      >
        <Link to="/">Home</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/request" element={<RequestTow />} />
        <Route path="/myrequests" element={<MyRequests />} />
        <Route path="/profile" element={<Profile />} />
        <Route
          path="/customer"
          element={<CustomerDashboard />}
        />
        <Route
          path="/driver"
          element={<DriverDashboard />}
        />
      </Routes>
    </>
  );
}

export default App;