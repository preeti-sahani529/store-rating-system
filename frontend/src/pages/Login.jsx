
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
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
      const res = await api.post(
        "/auth/login",
        formData
      );

      console.log("Login Response:", res.data);

      // Save token
      localStorage.setItem(
        "token",
        res.data.token
      );

      // Save role
      localStorage.setItem(
        "role",
        res.data.user.role
      );

      console.log(
        "Saved Token:",
        localStorage.getItem("token")
      );

      console.log(
        "Saved Role:",
        localStorage.getItem("role")
      );

      // Redirect according to role
      if (res.data.user.role === "admin") {
        navigate("/admin");
      } else if (res.data.user.role === "owner") {
        navigate("/owner");
      } else {
        navigate("/stores");
      }

    } catch (error) {
      console.error(error);

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );
    }
  };

  return (
    <div>
      <h1>Login</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          value={formData.password}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          Login
        </button>

      </form>

      <br />

      <Link to="/register">
        New User? Register Here
      </Link>
    </div>
  );
}

export default Login;

