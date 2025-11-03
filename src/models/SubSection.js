const mongoose = require("mongoose");

const subSectionSchema = new mongoose.Schema(
  {
    sectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Section",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: ["Video", "ReadingMaterial", "Quiz"],
      default: "Video",
    },

    //For videos
    videoUrl: {
      type: String,
      trim: true,
    },
    duration: {
      type: Number,  
    },

    // For reading materials
    readingMaterial: {
      fileUrl: { 
        type: String, 
        trim: true 
      },  
      fileType: { 
        type: String, 
        default: "pdf" },  
      description: { 
        type: String, 
        trim: true 
      },
    },

    // For quizzes 
    quizQuestions: [
      {
        question: { type: String },
        options: [String],
        correctAnswer: { type: Number },
      },
    ],

    order: {
      type: Number,
      default: 0,
    },

},{ timestamps: true });

module.exports = mongoose.model("SubSection", subSectionSchema);
