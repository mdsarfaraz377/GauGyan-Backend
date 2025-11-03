const Quiz = require("../models/Quiz");
const UserExamProgress = require("../models/UserExamProgress");
const Certificate = require("../models/Certificate");

exports.submitQuiz = async (req, res) => {
    try{
        const {userId, quizId, answers} = req.body;

        const quiz = await Quiz.findById(quizId);
        if(!quiz){
            return res.status(404).json({
                success: false,
                message: "Quiz not found",
            })
        }

        let score = 0, totalMarks = 0;
        quiz.questions.forEach((q,index) => {
            totalMarks += q.marks,
            correctOption = q.options.find(o => o.isCorrect);
            if(answers[index]?.seclectedOption == correctOption.text){
                score += q.marks;
            }
        })

        const percentage = (score/totalMarks)*100;
        const passed = score >= quiz.passingMarks;

        const progress = await UserExamProgress.create({
            userId,
            examId: quizId,
            courseId: quiz.courseId,
            score,
            totalMarks,
            percentage,
            completed: true
        });

        if(passed){
            await Certificate.create({
                userId,
                quizId,
                courseId: quiz.courseId,
                certificateUrl: `https://gaugyan.com/certificates/${userId}-${quizId}.pdf`,
            })
        }

        res.status(200).json({
            message: "Quiz Successfully Submitted",
            score,
            totalMarks,
            percentage,
            passed
        });
    }
    catch(error){
        res.status(500).json({
            message: error.message,
        })
    }
}