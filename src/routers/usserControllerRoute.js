const express = require("express");
const router = express.Router();
const {getUserExams} = require("../controllers/userController");

router.post("/:id/exams", getUserExams);

module.exports = router;