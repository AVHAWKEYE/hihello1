const express = require('express');
const cors = require('cors');
const path = require('path');
const studentRoutes = require('./routes/studentRoutes');
const { sendError } = require('./utils/response');

const app = express();
const PORT = process.env.PORT || 3000;

// ─── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Static Frontend ──────────────────────────────────────────────────────────
app.use(express.static(path.join(__dirname, '..', 'public')));

// ─── Request Logger ────────────────────────────────────────────────────────────
app.use((req, res, next) => {
  const now = new Date().toISOString();
  console.log(`[${now}]  ${req.method.padEnd(6)} ${req.originalUrl}`);
  next();
});

// ─── API Info Route ────────────────────────────────────────────────────────────
app.get('/api', (req, res) => {
  res.json({
    success: true,
    message: '🎓 Student CRUD REST API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    endpoints: {
      'GET    /api/students':          'Get all students (supports ?name=&course=&grade= filters)',
      'GET    /api/students/:id':      'Get student by ID',
      'POST   /api/students':          'Create a new student',
      'PUT    /api/students/:id':      'Full update of a student',
      'PATCH  /api/students/:id':      'Partial update of a student',
      'DELETE /api/students/:id':      'Delete a student by ID',
      'DELETE /api/students':          'Delete ALL students'
    },
    sampleBody: {
      name: 'John Doe',
      email: 'john.doe@university.edu',
      age: 21,
      course: 'Computer Science',
      grade: 'A',
      enrollmentYear: 2023
    }
  });
});

// ─── Student Routes ────────────────────────────────────────────────────────────
app.use('/api/students', studentRoutes);

// ─── 404 Handler ──────────────────────────────────────────────────────────────
app.use((req, res) => {
  sendError(res, 404, `Route '${req.originalUrl}' not found`);
});

// ─── Global Error Handler ──────────────────────────────────────────────────────
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  sendError(res, 500, 'Internal server error', [err.message]);
});

// ─── Start Server ──────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('╔══════════════════════════════════════════════╗');
  console.log('║       🎓  Student CRUD REST API  🎓          ║');
  console.log('╠══════════════════════════════════════════════╣');
  console.log(`║  Server running at  http://localhost:${PORT}   ║`);
  console.log(`║  API Base URL       http://localhost:${PORT}/api ║`);
  console.log('╚══════════════════════════════════════════════╝');
  console.log('');
  console.log('Available Endpoints:');
  console.log('  GET    http://localhost:3000/api/students');
  console.log('  GET    http://localhost:3000/api/students/:id');
  console.log('  POST   http://localhost:3000/api/students');
  console.log('  PUT    http://localhost:3000/api/students/:id');
  console.log('  PATCH  http://localhost:3000/api/students/:id');
  console.log('  DELETE http://localhost:3000/api/students/:id');
  console.log('  DELETE http://localhost:3000/api/students');
  console.log('');
});

module.exports = app;
