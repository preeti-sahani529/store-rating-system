import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function AdminUsers() {

  const navigate = useNavigate();

  const [users, setUsers] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [role, setRole] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await api.get(
        `/admin/users?name=${name}&email=${email}&address=${address}&role=${role}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
    }
        }
      );

      setUsers(res.data);

    } catch (error) {
      console.log(error);
    }

  };

  return (

    <div>

      <h1>All Users</h1>

      <div style={{ marginBottom: "20px" }}>

        <input
          type="text"
          placeholder="Search Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Search Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <input
          type="text"
          placeholder="Search Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          style={{ marginLeft: "10px" }}
        >
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="user">User</option>
          <option value="owner">Owner</option>
        </select>

        <button
          onClick={fetchUsers}
          style={{ marginLeft: "10px" }}
        >
          Search
        </button>

      </div>

      <table border="1" cellPadding="10">

        <thead>

          <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Role</th>
            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {
            users.map((user) => (

              <tr key={user.id}>

                <td>{user.name}</td>

                <td>{user.email}</td>

                <td>{user.address}</td>

                <td>{user.role}</td>

                <td>

                  <button
                    onClick={() =>
                      navigate(
                        `/admin/users/${user.id}`
                      )
                    }
                  >
                    View
                  </button>

                </td>

              </tr>

            ))
          }

        </tbody>

      </table>

    </div>

  );
}

export default AdminUsers;