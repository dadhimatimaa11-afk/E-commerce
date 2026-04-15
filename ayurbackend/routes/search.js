
const express = require("express");
const router = express.Router();
const { searchProducts } = require("../Controller/SearchController");

router.get("/", searchProducts);

module.exports = router;
