const mongoose = require("mongoose");

const sectionSchema = new mongoose.Schema({
    title:{
        type:String,
        req: true,
        trim: true,
    },
    courseId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Course",
        required: true,
    },
    description: {
        type: String,
        trim: true,
    },
    order: {
        type: Number,
        default: 0,
    },
    subSection: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "SubSection",
        },
    ],
}, {timestamps:true});

module.exports = mongoose.model("Section", sectionSchema);