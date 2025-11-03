const mongoose = required("mongoose");


const quizSchema = new mongoose.Schema({
    title: {
        type: String,
        req: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        req: true
    },
    sectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section",
        req: true,
    },
    subSectionId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SubSection",
        req: true,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
        req: true,
    },
    questions: [
        {
            questionText: {
                type: String,
                req: true,
            },
            options: [
                {
                    text: {
                        type: String,
                        isCorrect: {
                            type: Boolean,
                            default: false,
                        },
                    },
                },
            ],
            marks: {
                type: Number,
                default: 1,
            },
        }
    ],
    totalMarks: {
        type: Number,
        default: 0,
    },
    passingMarks: {
        type: Number,
        default: 0,
    },
    allowReattempt: {
        type: Boolean,
        default: true,
    },
    timeLimit: {
        type: Number,
    }
}, {timestamps: true});

module.exports = mongoose.model("Quiz", quizSchema);