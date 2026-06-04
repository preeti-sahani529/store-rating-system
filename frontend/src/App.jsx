import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import AdminDashboard from "./pages/AdminDashboard";
import StoreList from "./pages/StoreList";
import OwnerDashboard from "./pages/OwnerDashboard";
import ChangePassword from "./pages/ChangePassword";
import AdminUsers from "./pages/AdminUsers";
import AdminStores from "./pages/AdminStores";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route
            path="/admin"
            element={
              <ProtectedRoute
              allowedRole="admin"
              >
              <AdminDashboard />
              </ProtectedRoute>
 }
/>

        <Route
 path="/stores"
 element={
  <ProtectedRoute
   allowedRole="user"
  >
   <StoreList />
  </ProtectedRoute>
 }
/>

        <Route
 path="/owner"
 element={
  <ProtectedRoute
   allowedRole="owner"
  >
   <OwnerDashboard />
  </ProtectedRoute>
 }
/>

        <Route
          path="/change-password"
          element={<ChangePassword />}
        />
        <Route path="/admin/users" element={<AdminUsers />} />

        <Route path="/admin/stores" element={<AdminStores />} />
        <Route
 path="/admin"
 element={<AdminDashboard />}
/>

      </Routes>
    </BrowserRouter>
  );
}

export default App;