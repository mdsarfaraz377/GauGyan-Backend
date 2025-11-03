const mongoose = require("mongoose")

const courseProgress = new mongoose.Schema({
    courseID: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
    completedVidoes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubSection",
        }
    ],
    quizScores: [
        {
            quizId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Quiz",
            },
            score: {
                type: Number,
                default: 0,
            },
            totalMarks: {
                type: Number,
                default: 0
            },
        }
    ],
    letAccessd: {
        type: Date,
        default: Date.now,
    },
    isCourseCompleted: {
        type: Boolean,
        default: false,
    },
    certificateIssued: {
        type: Boolean,
        default: false,
    },
    
}, { timestamps: true});

module.exports = mongoose.model("courseProgress", courseProgress)