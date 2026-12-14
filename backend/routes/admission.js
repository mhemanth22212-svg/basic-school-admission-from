const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all admissions
router.get("/", (req, res) => {
    const sql = "SELECT * FROM admissions ORDER BY id DESC";

    db.query(sql, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error",
                error: err
            });
        }

        res.json({
            success: true,
            data: results
        });
    });
});

// Get admission by ID
router.get("/:id", (req, res) => {
    const id = req.params.id;

    const sql = "SELECT * FROM admissions WHERE id = ?";

    db.query(sql, [id], (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Database Error",
                error: err
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Admission not found"
            });
        }

        res.json({
            success: true,
            data: results[0]
        });
    });
});

// Add new admission
router.post("/", (req, res) => {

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
        (student_name, father_name, mother_name, dob, gender, class, phone, email, address)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [
            student_name,
            father_name,
            mother_name,
            dob,
            gender,
            class_name,
            phone,
            email,
            address
        ],
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Admission Failed",
                    error: err
                });
            }

            res.status(201).json({
                success: true,
                message: "Admission Submitted Successfully",
                admissionId: result.insertId
            });
        }
    );
});

// Update admission
router.put("/:id", (req, res) => {

    const id = req.params.id;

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
        UPDATE admissions
        SET
        student_name=?,
        father_name=?,
        mother_name=?,
        dob=?,
        gender=?,
        class=?,
        phone=?,
        email=?,
        address=?
        WHERE id=?
    `;

    db.query(
        sql,
        [
            student_name,
            father_name,
            mother_name,
            dob,
            gender,
            class_name,
            phone,
            email,
            address,
            id
        ],
        (err) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Update Failed",
                    error: err
                });
            }

            res.json({
                success: true,
                message: "Admission Updated Successfully"
            });
        }
    );
});

// Delete admission
router.delete("/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM admissions WHERE id=?",
        [id],
        (err) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Delete Failed",
                    error: err
                });
            }

            res.json({
                success: true,
                message: "Admission Deleted Successfully"
            });
        }
    );
});

module.exports = router;