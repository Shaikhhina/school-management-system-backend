// POST /api/students
const Student = require("../models/studentSchema");

const addStudent = async (req, res) => {
  try {
    const {
      fullName,
      email,
      studentId,
      grade,
      section,
      dateOfBirth,
      guardianName,
      guardianPhone,
      address,
    } = req.body;

    // Check required fields
    if (
      !fullName ||
      !email ||
      !studentId ||
      !grade ||
      !dateOfBirth ||
      !guardianName ||
      !guardianPhone
    ) {
      return res.status(400).json({ message: "All required fields must be filled" });
    }

    // Check duplicate email or studentId
    const existingStudent = await Student.findOne({
      $or: [{ email }, { studentId }],
    });

    if (existingStudent) {
      return res.status(400).json({
        message: "Student already exists with email or studentId",
      });
    }

    // Create student
    const student = await Student.create({
      fullName,
      email,
      studentId,
      grade,
      section,
      dateOfBirth,
      guardianName,
      guardianPhone,
      address,
    });

    res.status(201).json({
      message: "Student created successfully",
      student,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// PUT /api/students/:id
const updateStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      req.body,
      {
        new: true, // return updated data
        runValidators: true,
      }
    );

    if (!updatedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student updated successfully",
      student: updatedStudent,
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE /api/students/:id
const deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedStudent = await Student.findByIdAndDelete(id);

    if (!deletedStudent) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({
      message: "Student deleted successfully",
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });

    res.status(200).json({
        success: true, 
      count: students.length,
      data: students, 
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
      success: false,
    });
  }
};

module.exports = { addStudent, updateStudent, deleteStudent, getAllStudents };