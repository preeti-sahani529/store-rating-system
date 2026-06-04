const express = require("express");

const router = express.Router();

const {
  getAllStores,
  searchStores
} = require("../controllers/storeController");

router.get("/", getAllStores);
router.get("/search", searchStores);

module.exports = router;