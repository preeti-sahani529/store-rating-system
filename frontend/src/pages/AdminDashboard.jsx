import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
// import { Link } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
  });

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    navigate("/");
  };


useEffect(() => {

  const fetchDashboard = async () => {

    try {

      const token =
        localStorage.getItem("token");

      console.log("Token:", token);

      const res = await api.get(
        "/admin/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log(
        "Dashboard Data:",
        res.data
      );

      setDashboard(res.data);

    } catch (error) {

      console.log(
        "Dashboard Error:",
        error.response?.data ||
        error.message
      );

    }

  };

  fetchDashboard();

}, []);



  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Dashboard</h1>

      <Link to="/admin/users">
            Manage Users
          </Link>

          <br /><br />

          <Link to="/admin/stores">
            Manage Stores
          </Link>

          <br /><br />

          <Link to="/change-password">
      Change Password
    </Link>

    <br /><br />

      <div>
        <h3>Total Users: {dashboard.totalUsers}</h3>
      </div>

      <div>
        <h3>Total Stores: {dashboard.totalStores}</h3>
      </div>

      <div>
        <h3>Total Ratings: {dashboard.totalRatings}</h3>
      </div>

      <br />

      <button onClick={logout}>Logout</button>
    </div>
  );
}

export default AdminDashboard;