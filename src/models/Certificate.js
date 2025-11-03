const mongoose = require("mongoose");

const certificateSchema = new mongoose.schema({
    userId: {
        type: mongooose.Schema.Types.ObjectId,
        ref: "user",
        req: true,
    },
    quizId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Quiz",
        req: true,
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        req: true,
    },
    certificateUrl: {
        type: String
    },
    issuedAt: {
        type: Date,
        default: Date.now
    }
})