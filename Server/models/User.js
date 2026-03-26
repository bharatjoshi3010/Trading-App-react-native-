import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const UserScehma = new mongoose.Schema(
    {
        email: {
            type: String,
            required: true,
            unique: true,
            match : [
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
                "Please add a valid email",
            ],
        },
        password: {      //password is not always required because if we login with the google id or apple id then we do not use it
            type: String,
        },
        name: {
            type: String,
            maxlength: 50,
            minlength: 3,
        },
        login_pin:{
            type: String,
            minlength: 4,
            maxlength: 4,
        },
        phone_number:{
            type: String,
            match: [
                /^[0-9]{10}$/,
                "Please add a valid phone number",
            ],
            unique: true,
            sparse: true,
        },
        date_of_birth: Date,
        biometricKey: String,
        gender:{
            type: String,
            enum : ['male', 'female', 'other']
        },
        wrong_pin_attempts:{
            type: Number,
            default: 0,
        },
        blocked_untill_pin:{
            type: Date,
            default: null,
        },
        wrong_password_attempts:{
            type: Number,
            default: 0,
        },
        blocked_until_password: {
            type: Date,
            default: null,
        },
        balance: {
            type: Number,
            default: 50000.0,
        },

},
    { timestamps: true }
)