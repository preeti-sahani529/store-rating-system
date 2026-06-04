import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function OwnerDashboard() {
  const navigate = useNavigate();

  const [storeData, setStoreData] = useState([]);
  const [ratings, setRatings] = useState([]);

  useEffect(() => {
    fetchDashboard();
    fetchRatings();
  }, []);

  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/owner/dashboard", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStoreData(res.data);
    } catch (error) {
      console.log("Dashboard Error:", error);
    }
  };

  const fetchRatings = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await api.get("/owner/ratings", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setRatings(res.data);
    } catch (error) {
      console.log("Ratings Error:", error);
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/");
  };

  return (
    <div>
      <h1>Store Owner Dashboard</h1>

      <h2>Store Information</h2>

      {storeData.length > 0 ? (
        storeData.map((store) => (
          <div key={store.id}>
            <p>
              <strong>Store Name:</strong> {store.name}
            </p>

            <p>
              <strong>Average Rating:</strong>{" "}
              {store.averageRating || "No Ratings Yet"}
            </p>

            <hr />
          </div>
        ))
      ) : (
        <p>No Store Found</p>
      )}

      <h2>Users Who Rated Your Store</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Rating</th>
          </tr>
        </thead>

        <tbody>
          {ratings.length > 0 ? (
            ratings.map((user, index) => (
              <tr key={index}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.rating}</td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="3">No Ratings Available</td>
            </tr>
          )}
        </tbody>
      </table>

      <br />

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default OwnerDashboard;