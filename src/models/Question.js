const mongoose = required("mongoose");

const questionSchema = new mongoose.Schema({
    questionText: {
        type: String,
        req: true,
    },
    options: [
        {
            text: String,
            isCorrect: Boolean,
        },
    ],
    marks: Number,
    examId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Exam",
    }
}, {timestamps:true});

module.exports = mongoose.model("Question", questionSchema);