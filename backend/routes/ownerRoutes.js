const express = require("express");

const router = express.Router();

const verifyToken =require("../middleware/authMiddleware");

const authorizeRoles =require("../middleware/roleMiddleware");

const {getOwnerDashboard, getStoreRatings} =require("../controllers/ownerController");



router.get(
    "/dashboard",
    verifyToken,
    authorizeRoles("owner"),
    getOwnerDashboard
);

router.get(
    "/ratings",
    verifyToken,
    authorizeRoles("owner"),
    getStoreRatings
);

module.exports = router;