const { v4: uuidv4 } = require('uuid');
const { students } = require('../data/students');
const { validateStudent } = require('../utils/validator');
const { sendSuccess, sendError } = require('../utils/response');

// ─── GET /api/students ─────────────────────────────────────────────────────────
// Returns all students, with optional filtering by course or grade
const getAllStudents = (req, res) => {
  let result = [...students];

  const { course, grade, name } = req.query;

  if (course) {
    result = result.filter(s => s.course.toLowerCase().includes(course.toLowerCase()));
  }
  if (grade) {
    result = result.filter(s => s.grade === grade.toUpperCase());
  }
  if (name) {
    result = result.filter(s => s.name.toLowerCase().includes(name.toLowerCase()));
  }

  return sendSuccess(res, 200, 'Students retrieved successfully', result, {
    total: result.length,
    filters: { course: course || null, grade: grade || null, name: name || null }
  });
};

// ─── GET /api/students/:id ─────────────────────────────────────────────────────
const getStudentById = (req, res) => {
  const student = students.find(s => s.id === req.params.id);

  if (!student) {
    return sendError(res, 404, `Student with ID '${req.params.id}' not found`);
  }

  return sendSuccess(res, 200, 'Student retrieved successfully', student);
};

// ─── POST /api/students ────────────────────────────────────────────────────────
const createStudent = (req, res) => {
  const { name, email, age, course, grade, enrollmentYear } = req.body;

  // Validate required + optional fields
  const { valid, errors } = validateStudent({ name, email, age, course, grade, enrollmentYear });
  if (!valid) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  // Ensure email is unique
  const emailExists = students.some(s => s.email.toLowerCase() === email.toLowerCase());
  if (emailExists) {
    return sendError(res, 409, `A student with email '${email}' already exists`);
  }

  const newStudent = {
    id: uuidv4(),
    name: name.trim(),
    email: email.toLowerCase().trim(),
    age,
    course: course.trim(),
    grade: grade || 'N/A',
    enrollmentYear: enrollmentYear || new Date().getFullYear(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  };

  students.push(newStudent);

  return sendSuccess(res, 201, 'Student created successfully', newStudent);
};

// ─── PUT /api/students/:id ─────────────────────────────────────────────────────
// Full update – all fields required
const updateStudent = (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return sendError(res, 404, `Student with ID '${req.params.id}' not found`);
  }

  const { name, email, age, course, grade, enrollmentYear } = req.body;

  const { valid, errors } = validateStudent({ name, email, age, course, grade, enrollmentYear });
  if (!valid) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  // Check email conflict with a different student
  const emailConflict = students.some(
    (s, i) => s.email.toLowerCase() === email.toLowerCase() && i !== index
  );
  if (emailConflict) {
    return sendError(res, 409, `A student with email '${email}' already exists`);
  }

  const updatedStudent = {
    ...students[index],
    name: name.trim(),
    email: email.toLowerCase().trim(),
    age,
    course: course.trim(),
    grade: grade || students[index].grade,
    enrollmentYear: enrollmentYear || students[index].enrollmentYear,
    updatedAt: new Date().toISOString()
  };

  students[index] = updatedStudent;

  return sendSuccess(res, 200, 'Student updated successfully', updatedStudent);
};

// ─── PATCH /api/students/:id ───────────────────────────────────────────────────
// Partial update – only provided fields are updated
const patchStudent = (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return sendError(res, 404, `Student with ID '${req.params.id}' not found`);
  }

  if (Object.keys(req.body).length === 0) {
    return sendError(res, 400, 'Request body cannot be empty for PATCH');
  }

  const { valid, errors } = validateStudent(req.body, true);
  if (!valid) {
    return sendError(res, 400, 'Validation failed', errors);
  }

  // Email uniqueness check
  if (req.body.email) {
    const emailConflict = students.some(
      (s, i) => s.email.toLowerCase() === req.body.email.toLowerCase() && i !== index
    );
    if (emailConflict) {
      return sendError(res, 409, `A student with email '${req.body.email}' already exists`);
    }
  }

  const updatedStudent = {
    ...students[index],
    ...req.body,
    email: req.body.email ? req.body.email.toLowerCase().trim() : students[index].email,
    name: req.body.name ? req.body.name.trim() : students[index].name,
    updatedAt: new Date().toISOString()
  };

  students[index] = updatedStudent;

  return sendSuccess(res, 200, 'Student partially updated successfully', updatedStudent);
};

// ─── DELETE /api/students/:id ──────────────────────────────────────────────────
const deleteStudent = (req, res) => {
  const index = students.findIndex(s => s.id === req.params.id);

  if (index === -1) {
    return sendError(res, 404, `Student with ID '${req.params.id}' not found`);
  }

  const deleted = students.splice(index, 1)[0];

  return sendSuccess(res, 200, 'Student deleted successfully', {
    deletedStudent: deleted
  });
};

// ─── DELETE /api/students ──────────────────────────────────────────────────────
// Delete ALL students (dangerous – use with caution)
const deleteAllStudents = (req, res) => {
  const count = students.length;
  students.splice(0, students.length); // mutate in-place to keep reference

  return sendSuccess(res, 200, `All ${count} student(s) deleted successfully`, {
    deletedCount: count
  });
};

module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  patchStudent,
  deleteStudent,
  deleteAllStudents
};
