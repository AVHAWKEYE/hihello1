const { v4: uuidv4 } = require('uuid');

// In-memory data store with seed data
let students = [
  {
    id: uuidv4(),
    name: 'Alice Johnson',
    email: 'alice.johnson@university.edu',
    age: 20,
    course: 'Computer Science',
    grade: 'A',
    enrollmentYear: 2023,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Bob Smith',
    email: 'bob.smith@university.edu',
    age: 22,
    course: 'Information Technology',
    grade: 'B+',
    enrollmentYear: 2022,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Carol White',
    email: 'carol.white@university.edu',
    age: 21,
    course: 'Data Science',
    grade: 'A+',
    enrollmentYear: 2022,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'David Brown',
    email: 'david.brown@university.edu',
    age: 23,
    course: 'Software Engineering',
    grade: 'B',
    enrollmentYear: 2021,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  },
  {
    id: uuidv4(),
    name: 'Emma Davis',
    email: 'emma.davis@university.edu',
    age: 20,
    course: 'Cybersecurity',
    grade: 'A-',
    enrollmentYear: 2023,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

module.exports = { students };
