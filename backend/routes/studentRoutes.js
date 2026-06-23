const express = require("express");
const router = express.Router();
const Student = require("../models/Student");

router.post("/add", async (req , res) => {
    const student = new Student(req.body);
    await student.save();
    res.json(student);
});




router.get("/", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});




router.get("/:rollNo", async (req , res) => {
    
    const student = await Student.findOne({
        rollNo: req.params.rollNo

    });
    res.json(student);
});



module.exports = router;