const express = require("express");

const router = express.Router();

const verifyToken =
require("../middleware/authMiddleware");

const {
    addRating, updateRating
} =
require("../controllers/ratingController");



router.post(
    "/",
    verifyToken,
    addRating
);
router.put(
    "/",
    verifyToken,
    updateRating
);

module.exports = router;