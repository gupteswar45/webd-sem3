require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

// Middleware
app.use(cors());
app.use(express.json());

// Mongoose Schema & Model (studentDB database -> students collection)
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Student name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long'],
    },
    age: {
      type: Number,
      required: [true, 'Student age is required'],
      min: [1, 'Age must be a positive number'],
      max: [120, 'Age must be realistic'],
    },
    course: {
      type: String,
      required: [true, 'Course is required'],
      trim: true,
    },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

const Student = mongoose.model('Student', studentSchema);

// Helper to validate MongoDB ObjectId
const isValidId = (id) => mongoose.Types.ObjectId.isValid(id);

// Root Health / Info Route
app.get('/', (_req, res) => {
  res.status(200).json({
    message: 'Student REST API is running (Experiment 10)',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    endpoints: [
      'POST   /students',
      'GET    /students',
      'GET    /students/:id',
      'PUT    /students/:id',
      'DELETE /students/:id',
    ],
  });
});

// 1. CREATE - Add a new student (POST /students)
app.post('/students', async (req, res) => {
  try {
    const { name, age, course } = req.body;
    const student = new Student({ name, age, course });
    const savedStudent = await student.save();
    return res.status(201).json({
      message: 'Student created successfully',
      student: savedStudent,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: Object.values(err.errors).map((e) => e.message),
      });
    }
    return res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// 2. READ ALL - Get all students (GET /students)
app.get('/students', async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.status(200).json({
      count: students.length,
      students,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// 3. READ ONE - Get a student by ID (GET /students/:id)
app.get('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }
    const student = await Student.findById(id);
    if (!student) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json(student);
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// 4. UPDATE - Update a student by ID (PUT /students/:id)
app.put('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }
    const { name, age, course } = req.body;
    const updatedStudent = await Student.findByIdAndUpdate(
      id,
      { name, age, course },
      { new: true, runValidators: true }
    );
    if (!updatedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({
      message: 'Student updated successfully',
      student: updatedStudent,
    });
  } catch (err) {
    if (err.name === 'ValidationError') {
      return res.status(400).json({
        error: 'Validation failed',
        details: Object.values(err.errors).map((e) => e.message),
      });
    }
    return res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// 5. DELETE - Delete a student by ID (DELETE /students/:id)
app.delete('/students/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (!isValidId(id)) {
      return res.status(400).json({ error: 'Invalid student ID format' });
    }
    const deletedStudent = await Student.findByIdAndDelete(id);
    if (!deletedStudent) {
      return res.status(404).json({ error: 'Student not found' });
    }
    return res.status(200).json({
      message: 'Student deleted successfully',
      student: deletedStudent,
    });
  } catch (err) {
    return res.status(500).json({ error: 'Internal server error', details: err.message });
  }
});

// 404 Handler for unknown routes
app.use((_req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Connect to MongoDB and start server
async function startServer() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
    app.listen(PORT, () => {
      console.log(`Student REST API server running at http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  }
}

if (require.main === module) {
  startServer();
}

module.exports = { app, Student };
