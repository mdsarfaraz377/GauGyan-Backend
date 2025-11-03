const mongoose = require("mongoose");

const examSchema = new mongoose.Schema({
    title: {
        type: String,
        req: true,
    },
    description: [String],
    duration: Number,
    question: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Question",
        },
    ],
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user"
    },
},{timestamps:true});

module.exports = mongoose.model("Exam", examSchema);