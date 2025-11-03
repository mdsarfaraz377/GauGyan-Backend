const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.auth = async (req,res, next) => {
    try{
        const token = req.body.token || req.header("Authorization")?.replace("Bearer ", "");

        if(!token){
            return res.status(401).json({
                success: false,
                message: "Token missing. Please login again",
            })
        }

        try{
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
        }
        catch(error){
            return res.status(401).json({
                success:false,
                message:"Invalid or Expired token"
            })
        }
        next();
    }
    catch(error){
        res.status(500).json({
            message: error.message
        })
    }
}