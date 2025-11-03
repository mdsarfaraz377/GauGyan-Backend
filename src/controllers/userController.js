const User = require("../models/User")

exports.getUserExams = async (req, res) => {
    try{
        const userId = req.params.id;

        const user = await User.findById(userId)
        .populate({
            path: "examTaken",
            populate: {
                path: "examId",
                select: "title totalMarks",
            }
        })
        .exec()

        if(!user){
            return res.status(403).json({
                success: false,
                message: "User not found",
            })
        }

        //calculate total marks 
        const totalObtained = user.examTaken.reduce((sum, exam) => 
          sum + (exam.obtainedMarks || 0),0
        )
        res.status(200).json({
            userName: user.name,
            exams: user.examsTaken,
            totalObtainedMarks: totalObtained,
        });
    }
    catch(error){
        res.status(500).json({
            message: "Server error",
            error: error.message,
        })
    }
};

 