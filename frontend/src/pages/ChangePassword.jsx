import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function ChangePassword() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    oldPassword: "",
    newPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const changePassword = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const res = await api.put(
        "/auth/change-password",
        formData,
        {
          headers:{
  Authorization: `Bearer ${token}`
},
        }
      );

      alert(res.data.message);

      // Logout after password change
      localStorage.removeItem("token");
      localStorage.removeItem("role");

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Password Change Failed"
      );
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/");
  };

  return (
    <div>
      <h1>Change Password</h1>

      <form onSubmit={changePassword}>
        <input
          type="password"
          name="oldPassword"
          placeholder="Old Password"
          value={formData.oldPassword}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <input
          type="password"
          name="newPassword"
          placeholder="New Password"
          value={formData.newPassword}
          onChange={handleChange}
          required
        />

        <br />
        <br />

        <button type="submit">
          Update Password
        </button>
      </form>

      <br />

      <button onClick={logout}>
        Logout
      </button>
    </div>
  );
}

export default ChangePassword;