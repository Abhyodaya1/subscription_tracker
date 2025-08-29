import mongoose from "mongoose";

const userSchema = new mongoose.Schema ({
    name: {
        type: String,
        required: [true, "Name is required"],
        trim: true,
        minLength: 3,
        maxLength: 40
    },
    email: {
        type: String,
        unique: true,
        required: [true, "Email is required"],
        trim: true,
        minLength: 3,
        maxLength: 255,
        match: [/\S+@\S+\.\S+/, 'Please enter a valid email address.']
    },
    password: {
        type: String,
        required: [true, "Password is required"],
        minLength: 6,
    }
}, {timestamps: true});

const User = mongoose.model("User", userSchema);

export default User;