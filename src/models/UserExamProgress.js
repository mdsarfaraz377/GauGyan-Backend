const mongoose = require("mongoose");

const userExamProgressSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        required: true,
    },
    examId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exam",
        required: true,
    },
    answer: [
        {
            questionId: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Question",
            },
            selectedOption: String,
            isCorrect: Boolean,
        },
    ],
    score: {
        type: Number,
        default: 0,
    },
    completed: {
        type: Boolean,
        default: false,
    }
}, {timestamps: true});

module.exports = mongoose.model("UserExamProgress", userExamProgressSchema);