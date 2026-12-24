
const express = require("express");
const mongoose = require("mongoose");
const Student = require("./models/Student");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB Connected Successfully");

    app.listen(3000, () => {
        console.log("Server running on port 3000");
    });
})
.catch((error) => {
    console.log("MongoDB Connection Error:", error);
});


// 1. CREATE Student (POST)
app.post("/students", async (req, res) => {
    try {
        const student = new Student(req.body);
        await student.save();

        res.status(201).json({
            message: "Student Added Successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 2. READ All Students (GET)
app.get("/students", async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            message: "Students Retrieved Successfully",
            data: students
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});


// 3. READ Single Student (GET by ID)
app.get("/students/:id", async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Found Successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 4. UPDATE Student (PUT)
app.put("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Updated Successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});


// 5. DELETE Student (DELETE)
app.delete("/students/:id", async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student Not Found"
            });
        }

        res.status(200).json({
            message: "Student Deleted Successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});
