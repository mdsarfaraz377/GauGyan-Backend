const mongoose = require("mongoose");

// Define the user schema using the Mongoose Schema constructor
const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        email: {
            type: String,
            required: true,
            trim: true
        },

        password: {
            type: String,
            required: true,
            trime: true
        },

        // Define the role field with type String and enum values of "Admin", "learner", or "Visitor"
        accountType: {
            type: String,
            enum: ["Admin", "Learner", "Instructor"],
            required: true,
        },
        active: {
            type: Boolean,
            default: true,
        },
        approved: {
            type: Boolean,
            default: true,
        },
        additionalDetails: {
            type: mongoose.Schema.Types.ObjectId,
            required: true,
            ref: "Profile"
        },
        courses: [
            {
              type: mongoose.Schema.Types.ObjectId,
              ref: "Course",
            },
        ],
        token: {
            type: String,
        },
        resetPasswordExpires : {
            type : Date,
        },
        image: {
            type: String,
        },
        courseProgress: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "courseProgress",
            },
        ],
        examTaken: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "UserExamProgress",
            },
        ],
        examCreated: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Exam",
            },
        ],
    },
    {timestamps:true}
)

module.exports = mongoose.model("user", userSchema);