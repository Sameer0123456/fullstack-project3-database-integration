const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory storage
let tasks = [
  {
    id: 1,
    title: "Frontend Project 1 Complete Karo",
    description: "UI design aur responsiveness add karo",
    status: "completed",
    createdAt: new Date().toISOString()
  }
];

// GET all tasks
app.get('/tasks', (req, res) => {
  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks
  });
});

// POST new task
app.post('/tasks', (req, res) => {
  const { title, description, status = "pending" } = req.body;

  if (!title || !description) {
    return res.status(400).json({
      success: false,
      message: "Title aur Description dono required hain"
    });
  }

  if (typeof title !== 'string' || title.trim().length < 3) {
    return res.status(400).json({
      success: false,
      message: "Title minimum 3 characters ka hona chahiye"
    });
  }

  const newTask = {
    id: tasks.length + 1,
    title: title.trim(),
    description: description.trim(),
    status,
    createdAt: new Date().toISOString()
  };

  tasks.push(newTask);

  res.status(201).json({
    success: true,
    message: "Task successfully created!",
    data: newTask
  });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: "✅ Server is running perfectly!", 
    message: "DecodeLabs Project 2 Backend Ready" 
  });
});

// 404
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📍 GET  → /tasks`);
  console.log(`📍 POST → /tasks`);
});
