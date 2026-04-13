// routes/studentRoute.js
const express = require("express");
const router = express.Router();

const {
  addStudent,
  updateStudent,
  deleteStudent,
  getAllStudents
} = require("../controllers/student");

router.post("/add-student", addStudent);
router.put("/update-student/:id", updateStudent);
router.delete("/delete-student/:id", deleteStudent);
router.get("/get-all-student", getAllStudents);

module.exports = router;