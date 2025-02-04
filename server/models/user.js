const mongoose = require('mongoose');
const Schema = mongoose.Schema;
const userSchema = new Schema({
    name: {type: String, required: true, trim:true},
    email:{type: String, required: true, match: /^[^\s@]+@[^\s]+\.[^\s]+$/, unique: true},
    mobileNumber:{type: String, required: true, match: /^\d{10}$/, unique: true},
    password:{type: String, required: true},
})