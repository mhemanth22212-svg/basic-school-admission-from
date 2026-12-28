const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.get("/", (req, res) => {
    res.send("School Admission Backend is Running Successfully!");
});

app.use(cors());
app.use(express.json());

app.post('/admission', (req, res) => {

    const {
        student_name,
        father_name,
        mother_name,
        dob,
        gender,
        class_name,
        phone,
        email,
        address
    } = req.body;

    const sql = `
INSERT INTO admissions
(student_name,father_name,mother_name,dob,gender,class,phone,email,address)
VALUES (?,?,?,?,?,?,?,?,?)
`;

    db.query(sql, [
        student_name,
        father_name,
        mother_name,
        dob,
        gender,
        class_name,
        phone,
        email,
        address
    ], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json({
            message: "Admission Submitted Successfully"
        });

    });

});

app.listen(5001, () => {
    console.log("Server Running");
});