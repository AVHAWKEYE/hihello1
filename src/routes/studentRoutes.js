const express = require('express');
const router = express.Router();
const {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent,
  deleteAllStudents
} = require('../controllers/studentController');

// ────────────────────────────────────────────────────────────────────────────────
// Collection routes  →  /api/students
// ────────────────────────────────────────────────────────────────────────────────
router.get('/', getAllStudents);          // GET    all students (supports ?course=&grade=&name=)
router.post('/', createStudent);          // POST   create a new student
router.delete('/', deleteAllStudents);    // DELETE all students

// ────────────────────────────────────────────────────────────────────────────────
// Item routes        →  /api/students/:id
// ────────────────────────────────────────────────────────────────────────────────
router.get('/:id', getStudentById);       // GET    single student
router.put('/:id', updateStudent);        // PUT    full update
router.patch('/:id', patchStudent);       // PATCH  partial update
router.delete('/:id', deleteStudent);     // DELETE single student

module.exports = router;
