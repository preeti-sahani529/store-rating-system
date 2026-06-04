import { useEffect, useState } from "react";
import api from "../services/api";

function AdminStores() {

  const [stores, setStores] = useState([]);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");

  const [storeData, setStoreData] = useState({
    name: "",
    email: "",
    address: "",
    owner_id: ""
  });

  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await api.get(
        `/admin/stores?name=${name}&address=${address}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setStores(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setStoreData({
      ...storeData,
      [e.target.name]: e.target.value
    });

  };

  const addStore = async () => {

    try {

      const token = localStorage.getItem("token");

      await api.post(
        "/admin/add-store",
        storeData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Store Added Successfully");

      setStoreData({
        name: "",
        email: "",
        address: "",
        owner_id: ""
      });

      fetchStores();

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to Add Store"
      );

    }

  };

  return (

    <div>

      <h1>Store Management</h1>

      {/* Search Filters */}

      <input
        type="text"
        placeholder="Store Name"
        value={name}
        onChange={(e) =>
          setName(e.target.value)
        }
      />

      <input
        type="text"
        placeholder="Address"
        value={address}
        onChange={(e) =>
          setAddress(e.target.value)
        }
      />

      <button onClick={fetchStores}>
        Search
      </button>

      <br /><br />

      {/* Add Store Form */}

      <h2>Add Store</h2>

      <input
        type="text"
        name="name"
        placeholder="Store Name"
        value={storeData.name}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Store Email"
        value={storeData.email}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="text"
        name="address"
        placeholder="Store Address"
        value={storeData.address}
        onChange={handleChange}
      />

      <br /><br />

      <input
        type="number"
        name="owner_id"
        placeholder="Owner ID"
        value={storeData.owner_id}
        onChange={handleChange}
      />

      <br /><br />

      <button onClick={addStore}>
        Add Store
      </button>

      <br /><br />

      {/* Store Table */}

      <table border="1">

        <thead>

          <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Address</th>
            <th>Rating</th>

          </tr>

        </thead>

        <tbody>

          {stores.length > 0 ? (

            stores.map((store) => (

              <tr key={store.id}>

                <td>{store.name}</td>

                <td>{store.email}</td>

                <td>{store.address}</td>

                <td>{store.rating || "No Rating"}</td>

              </tr>

            ))

          ) : (

            <tr>
              <td colSpan="4">
                No Stores Found
              </td>
            </tr>

          )}

        </tbody>

      </table>

    </div>

  );

}

export default AdminStores;