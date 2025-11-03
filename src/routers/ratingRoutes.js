const express = require("express");
const { get } = require("mongoose");
const router = express.Router();

const {
    addRatingAndReviews, 
    getAverageRating,
    getCourseReviews,
    deleteReview
} = require("../controllers/ratingController");


router.post("/add", addRatingAndReviews);
router.get("/average/:courseId", getAverageRating);
router.get("/average/:courseId", getCourseReviews);
router.delete("/:reviewId", deleteReview);

module.exports = router;