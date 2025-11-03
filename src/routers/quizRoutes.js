const express = require("express");
const router = express.Router();
const {
  createQuiz,
  getAllQuizzes,
  getQuizById,
  submitQuiz,
} = require("../controllers/quizController");
const { auth, isInstructor, isAdmin } = require("../middleware/auth");

// Instructor/Admin creates quiz
router.post("/create", auth, isInstructor, createQuiz);

// Get all quizzes
router.get("/", auth, getAllQuizzes);

// Get single quiz by ID
router.get("/:id", auth, getQuizById);

// Submit quiz (for learner)
router.post("/submit", auth, submitQuiz);

module.exports = router;
