const express = require('express');
const app = express();

app.use(express.json());

// GET API
app.get('/api/v1/students', (req, res) => {
    res.json({
        message: "Students fetched successfully",
        students: [
            { id: 1, name: "Priya", department: "Cyber Security" },
            { id: 2, name: "Ravi", department: "CSE" }
        ]
    });
});

// Start server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});