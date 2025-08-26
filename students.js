const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());
mongoose.connect("mongodb://127.0.0.1:27017/studentdb")
    .then(() => console.log("MongoDB connected"))
    .catch(err => console.log("DB Connection Error:", err));
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    department: String,
    rollno: String
});
const Student = mongoose.model("Student", studentSchema);

app.post('/querycheck', async (req, res) => {
    const { name, age, department, rollno } = req.query;
    const newStudent = new Student({ name, age, department, rollno });
    try {
        await newStudent.save();
        res.status(201).send("Student inserted");
    } catch (error) {
        res.status(400).send("Error inserting student")
    };
});
app.get('/getallstudents', async (req, res) => {
    try {
        const data = await Student.find();
        res.send(data);
    } catch (error) {
        res.status(500).send("Error Fetching Students");
    }
})
app.get('/getstudentbyparams/:rollno', async (req, res) => {
    try {
        const { rollno } = req.params;
        const data = await Student.findOne({ rollno });
        if (data) {
            res.send(data);
        }
        else {
            res.status(404).send("Student Not Found");
        }
    } catch (error) {
        res.status(500).send("Error Fetching Students");
    }
})
app.delete('/deletebyroll', async (req, res) => {
    const { rollno } = req.body;
    try {
        const deleteCount = await Student.deleteOne({ rollno });
        if (deleteCount.deletedCount > 0) {
            res.send("Student Deleted");
        }
        else {
            res.status(404).send("Student Not Found");
        }
    } catch (error) {
        res.status(500).send("Error in deleting Student");
    }
})
// Student.findOneAndDelete({rollno})
app.put('/updatestudent', async (req, res) => {
    const { rollno, name, age, department } = req.body;
    try {
        const updatestudent = await Student.findOneAndUpdate({ rollno }, { name, age, department }, { new: true });
        if (updatestudent) {
            res.send("Student Updated");
        }
        else {
            res.status(404).send("Student not Found");
        }
    }
    catch (error) {
        res.status(500).send("Error updating student");
    }
})

app.listen(7000);