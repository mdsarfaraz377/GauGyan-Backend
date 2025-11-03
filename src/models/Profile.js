const mongoose = require("mongooose");

const profileSchema = new mongoose.Schema({
    gender: {
        type: String,
        enum: ["Male", "Female", "Other"],
    },
    dateOfBirth: {
        type:  Date,
    },
    about: {
        type: String,
        trim: true,
    },
    phoneNumber: {
        type: String,
        trim: true,
    },
    address: {
        type: String,
        trim: true,
    },

    //educational ui 
    educational: [
        {
            degree: String,
            instition: String,
            year: Number,
        },
    ],

    //skills shown on profile 
    skills: [
        {
            type: String
        }
    ],

    //social or community integration
    socialLinks: {
        facebook: {
            type: String,
        },
        twitter: {
            type: String
        },
        linkedin: {
            type: String
        },
        instagram: {
            type: String
        }
    },

    //for instructor or learners 
    experience: [
        {
            title: String,
            organization: String,
            duration: String,
            description: String
        },
    ],

    // Preferences for personalized recommendations
    preference: {
        language: {
            type: String,
            default: "English",
        },
        notifications: {
            type: Boolean,
            default: true
        },
    },
}, { timestamps: true});

module.exports = mongoose.model("Profile", profileSchema);