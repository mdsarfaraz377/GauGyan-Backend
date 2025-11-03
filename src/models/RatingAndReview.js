const mongoose = require("mongoose");

const ratingAndReviewSchema = new mongoose.model({
    user: {
        type : mongoose.Schema.Types.ObjectId,
        ref: "user",
        req: true
    },
    Course : {
        type: mongoose.Schema.Types.ObjectId,
        ref:"Course",
        req:true
    },
    rating:{
        type:Number,
        req: true,
        min:1,
        max:5
    },
    review: {
        type:String,
        trim:true,
    }
}, {timestamps:true});

module.exports = mongoose.model("RatingAndReview", ratingAndReviewSchema);