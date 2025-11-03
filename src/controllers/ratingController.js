const RatingAndReview = require("../models/RatingAndReview");
const Course = require("../models/Course");
const { default: mongoose } = require("mongoose");

exports.addRatingAndReview = async (req, res) => {
    try{
        const [courseId, rating, review] = req.body;
        const userId = req.user.id //for auth middleware or pending work 

        //check if user has already rated this course 
        const existingReview = await RatingAndReview.findOne({
            user: userId,
            course: courseId
        });

        if(existingReview){
            return res.status(400).json({
                success: false,
                message: "You have already reviewed this course"
            })
        }

        //create review 
        const newReview = await RatingAndReview.create({
            user: userId,
            course: courseId,
            rating, 
            review
        })

        //push review into course 
        await Course.findByIdAndUpdate(courseId, {
            $push: {
                reviews: newReview._id
            }
        })

        res.status(201).json({
            success: true,
            message: "Review added successfully"
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

exports.getAverageRating = async (req, res) => {
    try{
        const courseId = req.params.courseId;
        const result = await RatingAndReview.aggregate([
            {
                $match: {
                    course: new mongoose.Types.ObjectId(courseId)
                },
                $group: {
                    _id: null,
                    avgRating: {
                        $avg: "$rating"
                    },
                    totalReviews: {
                        $sum: 1,
                    }
                }
            }
        ]);

        res.status(200).json({
            success: true,
            averageRating: result[0]?.avgRating || 0,
            totalReviews: result[0]?.totalReviews || 0,
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

exports.getCourseReviews = async (req, res) => {
    try{
        const courseId = req.params.courseId;
        const reviews = await RatingAndReview.find({course:courseId})
        .populate("user", "name image")
        .sort({creaditAt: -1});

        res.status(200).json({
            success:true,
            reviews
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//delete review (only Admin)
exports.deleteReview = async(req, res) => {
    try{
        const { reviewId } = req.param;
        await RatingAndReview.findByIdAndDelete(reviewId);
        res.status(200).json({
            success: true,
            message: "Review deleted successfully"
        })
    }
    catch(error){
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}