const express = require("express");
const router = express.Router();

const {
  getDashboard,
  addStore,
  getAllUsers,
  getUserById,
  getAllStoresAdmin,
  addUser
} = require("../controllers/adminController");

const verifyToken = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");

router.get(
  "/dashboard",
  verifyToken,
  authorizeRoles("admin"),
  getDashboard
);

router.post(
  "/add-store",
  verifyToken,
  authorizeRoles("admin"),
  addStore
);

router.get(
 "/users",
 verifyToken,
 authorizeRoles("admin"),
 getAllUsers
);

router.get(
 "/users/:id",
 verifyToken,
 authorizeRoles("admin"),
 getUserById
);

router.post(
  "/add-user",
  verifyToken,
  authorizeRoles("admin"),
  addUser
);

router.get(
  "/stores",
  verifyToken,
  authorizeRoles("admin"),
  getAllStoresAdmin
);
module.exports = router;