# CodeCraftHub Learning Management System (LMS)

## Overview

CodeCraftHub is a simple Learning Management System (LMS) REST API built with Node.js and Express. It helps developers keep track of courses they want to learn and manage their learning progress.

The application stores data in a local JSON file and does not require a database, making it ideal for beginners learning REST API fundamentals.

---

## Features

- Full CRUD (Create, Read, Update, Delete) operations for course management
- JSON file-based storage (no database required)
- RESTful API design
- Input validation
- Status tracking for learning progress
- Automatic course ID generation
- Automatic timestamp creation
- CORS enabled for frontend integration
- Error handling and validation messages
- Statistics endpoint for course summaries

---

## Technology Stack

- Node.js
- Express.js
- CORS
- JSON file storage

---

## Installation

### Prerequisites

- Node.js installed
- npm installed
- Git (optional)

### Steps

1. Clone or download the project.

2. Navigate to the project directory:

```bash
cd CodeCraftHub
```

3. Install dependencies:

```bash
npm install
```

---

## Running the Application

Start the server:

```bash
npm start
```

The API will be available at:

```text
http://localhost:5000
```

If successful, you will see:

```text
CodeCraftHub API running on http://localhost:5000
```

---

## Project Structure

```text
CodeCraftHub/
├── app.js           # Main Express application
├── courses.json     # Data storage
├── package.json     # Project configuration
├── package-lock.json
├── README.md
└── .gitignore
```

---

## API Endpoints

### 1. Get All Courses

**GET** `/api/courses`

Example:

```bash
curl http://localhost:5000/api/courses
```

---

### 2. Get Course by ID

**GET** `/api/courses/:id`

Example:

```bash
curl http://localhost:5000/api/courses/1
```

---

### 3. Add a Course

**POST** `/api/courses`

Request Body:

```json
{
  "name": "Python Basics",
  "description": "Learn Python fundamentals",
  "target_date": "2025-12-31",
  "status": "Not Started"
}
```

Example:

```bash
curl -X POST http://localhost:5000/api/courses ^
-H "Content-Type: application/json" ^
-d "{\"name\":\"Python Basics\",\"description\":\"Learn Python fundamentals\",\"target_date\":\"2025-12-31\",\"status\":\"Not Started\"}"
```

---

### 4. Update a Course

**PUT** `/api/courses/:id`

Request Body Example:

```json
{
  "status": "In Progress"
}
```

Example:

```bash
curl -X PUT http://localhost:5000/api/courses/1 ^
-H "Content-Type: application/json" ^
-d "{\"status\":\"In Progress\"}"
```

---

### 5. Delete a Course

**DELETE** `/api/courses/:id`

Example:

```bash
curl -X DELETE http://localhost:5000/api/courses/1
```

---

### 6. Course Statistics (Optional Enhancement)

**GET** `/api/courses/stats`

Returns:

- Total number of courses
- Number of courses in "Not Started" status
- Number of courses in "In Progress" status
- Number of courses in "Completed" status

Example:

```bash
curl http://localhost:5000/api/courses/stats
```

Sample Response:

```json
{
  "total_courses": 2,
  "not_started": 1,
  "in_progress": 0,
  "completed": 1
}
```

---

## Course Object Structure

```json
{
  "id": 1,
  "name": "Python Basics",
  "description": "Learn Python fundamentals",
  "target_date": "2025-12-31",
  "status": "Completed",
  "created_at": "2026-12-02T14:18:35.188Z"
}
```

### Valid Status Values

- Not Started
- In Progress
- Completed

---

## Error Handling

The API returns appropriate HTTP status codes and error messages.

### Missing Required Fields

```json
{
  "error": "All fields are required."
}
```

### Invalid Status

```json
{
  "error": "Status must be Not Started, In Progress, or Completed."
}
```

### Invalid Date Format

```json
{
  "error": "target_date must be in YYYY-MM-DD format."
}
```

### Course Not Found

```json
{
  "error": "Course not found."
}
```

---

## Testing

The API was tested using curl commands for:

- Create Course
- Read All Courses
- Read Course by ID
- Update Course
- Delete Course
- Statistics Endpoint
- Error Handling

---

## Troubleshooting

### Problem: Cannot find module 'express'

Solution:

```bash
npm install
```

---

### Problem: Port 5000 already in use

Solution:

Stop the application using port 5000 or change the PORT value in `app.js`.

---

### Problem: PowerShell blocks npm commands

Solution:

Run:

```powershell
Set-ExecutionPolicy -ExecutionPolicy Bypass -Scope Process
```

Or use:

```cmd
npm.cmd start
```

---

### Problem: Course not found

Solution:

Verify that the course ID exists by running:

```bash
curl http://localhost:5000/api/courses
```

---

## License

This project was created for educational purposes as part of the CodeCraftHub REST API learning project.
