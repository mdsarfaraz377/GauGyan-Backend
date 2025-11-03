const CourseProgress = require("../models/CourseProgress");

exports.markComplete = async (req, res) => {
    try{
        const {userId, courseId, subSectionId} = req.body;

        if(!userId || !courseId || !subSectionId) {
            return res.status(400).json({ 
                message: "All fields are required" 
            });
        }

        const progress = await CourseProgress.findOneAndUpdate(
            {userId, courseID: courseId},
            {
                $addtoSet: {completedVideos:subSectionId}, //add only unique subsection id
                lastAccessed: Date.now()
            },
            {upsert:true,
            new:true}
        );

        res.status(200).json({
            message: "Progress updated",
            progress,
        })
    }
    catch(error){
        res.status(500).json({
            message: error.message
        });
    }
};