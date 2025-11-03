const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
    courseName: {
        type: String
    },
    courseDescription: {
        type: String
    },
    instructor: {
        type: mongoose.Schema.Type.ObjectId,
        req: true,
        ref: "user",
    },
    whatYouWillLearn: {
        type: String,
    },
    courseContent: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Section",
        },
    ],
    ratingAndReviews: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref:"RatingAndReview",
        },
    ],
    price: {
        type: Number
    },
    thumbnail: {
        type: String,
    },
    tag: {
        type: [String],
        required: true
    },
    categroy: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref : "Category",
        },
    ],
    learnersEnrolled: [
        {
            type: mongoose.Schema.Types.ObjectId,
            req: true,
            ref: "user",
        },
    ],
    instruction: {
        type: [string],
    },
    status: {
        type: String,
        enum: ["Draft", "Published"],
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
})