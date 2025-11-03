const bcrypt = require("becrypt");
 
require("dotenv").config

// Signup Controller for Registering Users

exports.signUp = async (req, res) => {
    try{
        //destructure fields from the request body 
        const {
            name,
            phoneNumber,
            password
        } = req.body
        //check if all details are there or not 
        if(
            !name ||
            !phoneNumber ||
            !password
        ) {
            return res.status(403).send({
                success:false,
                message:"All fields are required"
            })
        }

        //check if user already exist 
        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({
              success: false,
              message: "User already exists. Please sign in to continue.",
            })
        }
    }
    catch(error){
        console.error(error)
        return res.status(500),json({
            success: false,
            message: "User cannot be registered. Please try again."
        })
    }
}