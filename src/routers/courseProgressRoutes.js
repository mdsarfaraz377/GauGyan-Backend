const express = require("express");
const router = express.Router();
const {markComplete} = require("../controllers/courseProgressController");

router.post("/mark-complete", markComplete);

module.exports = router;