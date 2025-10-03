const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// This data is moved from your p.html file
const mockCourses = [
    {
        id: 1,
        title: "Complete Web Development Bootcamp",
        description: "Master full-stack web development from HTML/CSS basics to advanced JavaScript, React, and backend technologies.",
        videos: [
            { id: 1, title: "HTML Basics & Structure", youtubeId: "qz0aGYrrlhU", duration: "45:32" },
            { id: 2, title: "CSS Styling & Layouts", youtubeId: "1Rs2ND1ryYc", duration: "52:18" },
            { id: 3, title: "CSS Flexbox & Grid", youtubeId: "JJSoEo8JSnc", duration: "38:47" },
            { id: 4, title: "JavaScript Fundamentals", youtubeId: "PkZNo7MFNFg", duration: "42:15" },
            { id: 5, title: "DOM Manipulation", youtubeId: "y17RuWkWdn8", duration: "35:28" },
            { id: 6, title: "JavaScript ES6+ Features", youtubeId: "WZQc7RUAg18", duration: "48:33" },
            { id: 7, title: "Async JavaScript & APIs", youtubeId: "PoRJizFvM7s", duration: "44:12" },
            { id: 8, title: "React.js Introduction", youtubeId: "bMknfKXIFA8", duration: "38:55" },
            { id: 9, title: "React Hooks & State Management", youtubeId: "TNhaISOUy6Q", duration: "41:37" },
            { id: 10, title: "Building React Projects", youtubeId: "hQAHSlTtcmY", duration: "56:24" },
            { id: 11, title: "Node.js & Backend Basics", youtubeId: "TlB_eWDSMt4", duration: "49:18" },
            { id: 12, title: "Express.js & REST APIs", youtubeId: "pKd0Rpw7O48", duration: "43:27" },
            { id: 13, title: "Database Integration (MongoDB)", youtubeId: "ExcRbA7fy_A", duration: "47:33" },
            { id: 14, title: "Authentication & Security", youtubeId: "F-sFp_AvHc8", duration: "39:42" },
            { id: 15, title: "Deployment & Production", youtubeId: "kUMe1FH4CHE", duration: "35:16" }
        ],
        progress: 0,
        language: "javascript",
        featured: true,
        level: "Beginner to Advanced",
        totalDuration: "11h 38m",
        students: 2847
    },
    {
        id: 2,
        title: "JavaScript Fundamentals",
        description: "Master the basics of JavaScript programming with hands-on exercises and real-world projects.",
        videos: [
            { id: 1, title: "Variables and Data Types", youtubeId: "PkZNo7MFNFg", duration: "15:30" },
            { id: 2, title: "Functions and Scope", youtubeId: "y17RuWkWdn8", duration: "22:45" },
            { id: 3, title: "Objects and Arrays", youtubeId: "WZQc7RUAg18", duration: "18:20" }
        ],
        progress: 65,
        language: "javascript",
        level: "Beginner",
        totalDuration: "56m",
        students: 1523
    },
    {
        id: 3,
        title: "Python for Beginners",
        description: "Learn Python programming from scratch with interactive coding challenges and AI guidance.",
        videos: [
            { id: 1, title: "Python Syntax Basics", youtubeId: "kqtD5dpn9C8", duration: "20:15" },
            { id: 2, title: "Control Structures", youtubeId: "HBxCHonP6Ro", duration: "25:30" },
            { id: 3, title: "Data Structures", youtubeId: "W8KRzm-HUcc", duration: "30:00" }
        ],
        progress: 30,
        language: "python",
        level: "Beginner",
        totalDuration: "1h 15m",
        students: 987
    },
    {
        id: 4,
        title: "React Development",
        description: "Build modern web applications with React.js, hooks, and component-based architecture.",
        videos: [
            { id: 1, title: "React Basics", youtubeId: "bMknfKXIFA8", duration: "28:45" },
            { id: 2, title: "State and Props", youtubeId: "TNhaISOUy6Q", duration: "35:20" },
            { id: 3, title: "Hooks and Effects", youtubeId: "hQAHSlTtcmY", duration: "40:15" }
        ],
        progress: 0,
        language: "javascript",
        level: "Intermediate",
        totalDuration: "1h 44m",
        students: 756
    },
    {
        id: 5,
        title: "🧵 Full C Programming Course",
        description: "A complete, in-depth course on C programming, covering fundamental concepts, control flow, data structures, and advanced features.",
        videos: [
            { id: 1, title: "🧵 Variables, Operators and Input/ Output (Part 1)", youtubeId: "rQoqCP7LX60", duration: "4h 02m" },
            { id: 2, title: "🧵 If Else & Control Structures (Part 2)", youtubeId: "7PSfRdeY5qE", duration: "2h 55m" },
            { id: 3, title: "🧵 Loops, Functions, and Arrays (Part 3 - Simulated)", youtubeId: "kqtD5dpn9C8", duration: "3h 10m" }
        ],
        progress: 0,
        language: "c", 
        level: "Beginner to Intermediate",
        totalDuration: "10h 07m",
        students: 4102
    }
];

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API route to get course data
app.get('/api/courses', (req, res) => {
    res.json(mockCourses);
});

// Serve the main HTML file
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'p.html'));
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});