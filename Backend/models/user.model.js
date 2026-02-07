import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: true
    },
    username: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    gender: {
        type: String,
        required: true,
        enum:["male","female"]
    },
    profilePic: {
        type: String,
        default: ""
    },
    bio: {
        type: String,
        default: "",
        maxlength: 200
    },
    gamingProfiles: {
        steam: { type: String, default: "" },
        discord: { type: String, default: "" },
        epicGames: { type: String, default: "" },
        xbox: { type: String, default: "" },
        psn: { type: String, default: "" },
        riot: { type: String, default: "" },
        battlenet: { type: String, default: "" }
    },
    favoriteGames: [{
        type: String
    }],
    gamingStatus: {
        status: {
            type: String,
            enum: ["online", "away", "dnd", "offline", "playing"],
            default: "online"
        },
        currentGame: {
            type: String,
            default: ""
        },
        customStatus: {
            type: String,
            default: "",
            maxlength: 100
        }
    }
},{timestamps:true});

const User = mongoose.model("User", userSchema);

export default User;