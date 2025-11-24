const express = require('express');
const app = express();
const port = 3000;

// In-memory student storage
let students = [];

// Middleware to parse JSON bodies
app.use(express.json());

app.post('/students', (req, res) => {
    const { name, age, course, year, status } = req.body;

    // Validation
    if (!name || !age || !course || !year) {
        return res.status(400).send("All fields are required");
    }

    if (isNaN(age)) {
        return res.status(400).send("Age must be a number");
    }

    // New student object
    const newStudent = {
        id: students.length + 1,   // simple auto-increment ID
        name,
        age: Number(age),
        course,
        year,
        status: status || "active"
    };

    students.push(newStudent);

    res.status(201).json(newStudent);
});

// GET all students
app.get('/students', (req, res) => {
    try {
        return res.status(200).json(students);
    } catch (err) {
        return res.status(500).send("Server Error");
    }
});

app.listen(port, () =>
    console.log(`Server running on http://localhost:${port}`)
);
