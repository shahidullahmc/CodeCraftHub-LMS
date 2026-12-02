// Import required packages
const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

// Create Express application
const app = express();
const PORT = 5000;

// Enable CORS and JSON request parsing
app.use(cors());
app.use(express.json());

// Location of the JSON data file
const FILE_PATH = path.join(__dirname, "courses.json");

// Create courses.json automatically if it does not exist
if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify([], null, 2));
    console.log("courses.json created.");
}

/**
 * Read all courses from JSON file
 */
function readCourses() {
    try {
        const data = fs.readFileSync(FILE_PATH, "utf8");
        return JSON.parse(data || "[]");
    } catch (error) {
        throw new Error("Error reading courses file.");
    }
}

/**
 * Save courses to JSON file
 */
function writeCourses(courses) {
    try {
        fs.writeFileSync(
            FILE_PATH,
            JSON.stringify(courses, null, 2)
        );
    } catch (error) {
        throw new Error("Error writing courses file.");
    }
}

// Allowed status values
const validStatuses = [
    "Not Started",
    "In Progress",
    "Completed"
];

/**
 * Validate YYYY-MM-DD date format
 */
function isValidDate(dateString) {
    const pattern = /^\d{4}-\d{2}-\d{2}$/;
    return pattern.test(dateString);
}

/**
 * Home route
 */
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to CodeCraftHub API"
    });
});

/**
 * CREATE COURSE
 * POST /api/courses
 */
app.post("/api/courses", (req, res) => {
    try {
        const {
            name,
            description,
            target_date,
            status
        } = req.body;

        // Check required fields
        if (
            !name ||
            !description ||
            !target_date ||
            !status
        ) {
            return res.status(400).json({
                error: "All fields are required."
            });
        }

        // Validate date format
        if (!isValidDate(target_date)) {
            return res.status(400).json({
                error: "target_date must be in YYYY-MM-DD format."
            });
        }

        // Validate status
        if (!validStatuses.includes(status)) {
            return res.status(400).json({
                error:
                    "Status must be Not Started, In Progress, or Completed."
            });
        }

        const courses = readCourses();

        // Generate next ID
        const nextId =
            courses.length > 0
                ? Math.max(...courses.map(course => course.id)) + 1
                : 1;

        const newCourse = {
            id: nextId,
            name,
            description,
            target_date,
            status,
            created_at: new Date().toISOString()
        };

        courses.push(newCourse);

        writeCourses(courses);

        res.status(201).json({
            message: "Course created successfully.",
            course: newCourse
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

/**
 * GET ALL COURSES
 * GET /api/courses
 */
app.get("/api/courses", (req, res) => {
    try {
        const courses = readCourses();
        res.status(200).json(courses);
    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

/**
 * COURSE STATISTICS
 * GET /api/courses/stats
 */
app.get("/api/courses/stats", (req, res) => {
    try {
        const courses = readCourses();

        const stats = {
            total_courses: courses.length,
            not_started: courses.filter(
                course => course.status === "Not Started"
            ).length,
            in_progress: courses.filter(
                course => course.status === "In Progress"
            ).length,
            completed: courses.filter(
                course => course.status === "Completed"
            ).length
        };

        res.status(200).json(stats);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

/**
 * GET ONE COURSE
 * GET /api/courses/:id
 */
app.get("/api/courses/:id", (req, res) => {
    try {
        const courseId = parseInt(req.params.id);

        const courses = readCourses();

        const course = courses.find(
            c => c.id === courseId
        );

        if (!course) {
            return res.status(404).json({
                error: "Course not found."
            });
        }

        res.status(200).json(course);

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

/**
 * UPDATE COURSE
 * PUT /api/courses/:id
 */
app.put("/api/courses/:id", (req, res) => {
    try {
        const courseId = parseInt(req.params.id);

        const courses = readCourses();

        const index = courses.findIndex(
            c => c.id === courseId
        );

        if (index === -1) {
            return res.status(404).json({
                error: "Course not found."
            });
        }

        const {
            name,
            description,
            target_date,
            status
        } = req.body;

        if (
            status &&
            !validStatuses.includes(status)
        ) {
            return res.status(400).json({
                error:
                    "Status must be Not Started, In Progress, or Completed."
            });
        }

        if (
            target_date &&
            !isValidDate(target_date)
        ) {
            return res.status(400).json({
                error: "target_date must be in YYYY-MM-DD format."
            });
        }

        // Update only provided fields
        courses[index] = {
            ...courses[index],
            ...(name && { name }),
            ...(description && { description }),
            ...(target_date && { target_date }),
            ...(status && { status })
        };

        writeCourses(courses);

        res.status(200).json({
            message: "Course updated successfully.",
            course: courses[index]
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

/**
 * DELETE COURSE
 * DELETE /api/courses/:id
 */
app.delete("/api/courses/:id", (req, res) => {
    try {
        const courseId = parseInt(req.params.id);

        const courses = readCourses();

        const index = courses.findIndex(
            c => c.id === courseId
        );

        if (index === -1) {
            return res.status(404).json({
                error: "Course not found."
            });
        }

        const deletedCourse = courses[index];

        courses.splice(index, 1);

        writeCourses(courses);

        res.status(200).json({
            message: "Course deleted successfully.",
            course: deletedCourse
        });

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
});

/**
 * Start server
 */
app.listen(PORT, () => {
    console.log(
        `CodeCraftHub API running on http://localhost:${PORT}`
    );
});
