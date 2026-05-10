# 🎓 Student CRUD REST API

A complete **Express.js** REST API for managing student data with full **CRUD** (Create, Read, Update, Delete) operations.

## 📁 Project Structure

```
expressapplication/
├── src/
│   ├── server.js                    # Entry point – Express app & middleware
│   ├── routes/
│   │   └── studentRoutes.js         # Route definitions
│   ├── controllers/
│   │   └── studentController.js     # Business logic for all CRUD operations
│   ├── data/
│   │   └── students.js              # In-memory data store with seed data
│   └── utils/
│       ├── validator.js             # Input validation helper
│       └── response.js              # Standardized response helper
├── postman/
│   └── Student_CRUD_API.postman_collection.json  # Ready-to-import Postman collection
├── package.json
└── README.md
```

## 🚀 Getting Started

### Install & Run

```bash
npm install
npm run dev      # Development mode with auto-reload (nodemon)
# or
npm start        # Production mode
```

Server starts at: **http://localhost:3000**

---

## 📡 API Endpoints

| Method   | Endpoint                | Description                        |
|----------|-------------------------|------------------------------------|
| `GET`    | `/api/students`         | Get all students (with filters)    |
| `GET`    | `/api/students/:id`     | Get a student by ID                |
| `POST`   | `/api/students`         | Create a new student               |
| `PUT`    | `/api/students/:id`     | Full update a student              |
| `PATCH`  | `/api/students/:id`     | Partial update a student           |
| `DELETE` | `/api/students/:id`     | Delete a student by ID             |
| `DELETE` | `/api/students`         | Delete ALL students                |

---

## 🔍 Filtering (GET All)

Supports optional query parameters:

```
GET /api/students?course=Computer&grade=A&name=John
```

| Parameter | Description                      |
|-----------|----------------------------------|
| `course`  | Filter by course name (partial)  |
| `grade`   | Filter by exact grade (e.g. A+)  |
| `name`    | Filter by student name (partial) |

---

## 📨 Request Body

### Required fields (POST / PUT)
```json
{
  "name": "John Doe",
  "email": "john.doe@university.edu",
  "age": 21,
  "course": "Computer Science"
}
```

### Optional fields
```json
{
  "grade": "A+",
  "enrollmentYear": 2023
}
```

### Valid grades
`A+`, `A`, `A-`, `B+`, `B`, `B-`, `C+`, `C`, `C-`, `D`, `F`

---

## 📦 Response Format

All responses follow a consistent structure:

### ✅ Success
```json
{
  "success": true,
  "message": "Student created successfully",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "data": { ... }
}
```

### ❌ Error
```json
{
  "success": false,
  "message": "Validation failed",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "errors": [
    "name: must be between 2 and 100 characters",
    "email: must be a valid email address"
  ]
}
```

---

## 🧪 Testing with Postman

1. Open **Postman**
2. Click **Import** → **File**
3. Select `postman/Student_CRUD_API.postman_collection.json`
4. Set the `studentId` collection variable using an ID from the **GET All Students** response
5. Run any request!

### Included Requests
- 🏠 API Info
- 📋 GET All Students
- 📋 GET Students with Filters
- 🔍 GET Student By ID
- ➕ POST Create Student
- ✏️ PUT Update Student (Full)
- 🔧 PATCH Update Student (Partial)
- 🗑️ DELETE Student By ID
- 🔥 DELETE All Students
- ❌ Error scenarios (404, 400 Validation)

---

## 📋 HTTP Status Codes Used

| Code  | Meaning                           |
|-------|-----------------------------------|
| `200` | Success                           |
| `201` | Created                           |
| `400` | Bad Request (validation error)    |
| `404` | Student not found                 |
| `409` | Conflict (duplicate email)        |
| `500` | Internal Server Error             |

---

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Storage**: In-memory (array) – resets on server restart
- **Libraries**: `cors`, `uuid`, `nodemon`
