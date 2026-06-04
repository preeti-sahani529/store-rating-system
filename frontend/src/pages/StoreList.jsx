import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

function StoreList() {

  const navigate = useNavigate();

  const [stores, setStores] = useState([]);

  const [keyword, setKeyword] = useState("");

  const [ratingData, setRatingData] = useState({});


  useEffect(() => {
    fetchStores();
  }, []);

  const fetchStores = async () => {

    try {

      const res =
      await api.get("/stores");

      setStores(res.data);

    }
    catch(error){
      console.log(error);
    }

  };

  const searchStores = async () => {

  try {

    const res =
    await api.get(
      `/stores/search?keyword=${keyword}`
    );

    setStores(res.data);

  } catch (error) {

    console.log(error);

  }

};

const submitRating = async (storeId) => {

  try {

    const token =
    localStorage.getItem("token");

    await api.post(
      "/ratings",
      {
        store_id: storeId,
        rating: ratingData[storeId]
      },
      {
        headers: {
          Authorization: token
        }
      }
    );

    alert("Rating Submitted");

    fetchStores();

  } catch (error) {

    console.log(error);

  }

};

const updateRating = async (storeId) => {

  try {

    const token =
    localStorage.getItem("token");

    await api.put(
      "/ratings",
      {
        store_id: storeId,
        rating: ratingData[storeId]
      },
      {
        headers: {
          Authorization: token
        }
      }
    );

    alert("Rating Updated");

    fetchStores();

  } catch (error) {

    console.log(error);

  }

};

const logout = () => {

  localStorage.removeItem("token");

  localStorage.removeItem("role");

  navigate("/");

};

  return (

    <div>

      <h1>Store List</h1>

<input
  type="text"
  placeholder="Search Store"
  value={keyword}
  onChange={(e) =>
    setKeyword(e.target.value)
  }
/>

<button onClick={searchStores}>
  Search
</button>

<br />
<br />

      <table border="1">

        <thead>

          <tr>
  <th>Name</th>
  <th>Email</th>
  <th>Address</th>
  <th>Average Rating</th>
  <th>Select Rating</th>
  <th>Submit</th>
  <th>Update</th>
</tr>
        </thead>

        <tbody>

          {
            stores.map((store)=>(

              <tr key={store.id}>

  <td>{store.name}</td>

  <td>{store.email}</td>

  <td>{store.address}</td>

  <td>{store.averageRating}</td>

  <td>

    <select
      onChange={(e) =>
        setRatingData({
          ...ratingData,
          [store.id]:
          e.target.value
        })
      }
    >

      <option>Select</option>

      <option value="1">1</option>

      <option value="2">2</option>

      <option value="3">3</option>

      <option value="4">4</option>

      <option value="5">5</option>

    </select>

  </td>

  <td>

    <button
      onClick={() =>
        submitRating(store.id)
      }
    >
      Submit
    </button>

  </td>

  <td>

    <button
      onClick={() =>
        updateRating(store.id)
      }
    >
      Update
    </button>

  </td>

</tr>


            ))
          }

        </tbody>

      </table>
      <br />

<button onClick={logout}>
  Logout
</button>

    </div>

  );

}

export default StoreList;