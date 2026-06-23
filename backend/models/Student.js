const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema ({
        roolNo: Number,
        name: String ,
        attendance: Number,
        marks: Number 
});

module.exports = mongoose.model(
    "Student",
    StudentSchema


);
