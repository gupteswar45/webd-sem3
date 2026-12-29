require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
const PORT = Number(process.env.PORT) || 3009;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

app.use(cors());
app.use(express.json());

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    age: { type: Number, required: [true, 'Age is required'], min: 1, max: 120 },
    course: { type: String, required: [true, 'Course is required'], trim: true },
  },
  { collection: 'students', timestamps: true, versionKey: false }
);

const Student = mongoose.model('Student', studentSchema);

app.get('/', (_req, res) => {
  res.json({
    message: 'Experiment 9: Student REST API running',
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// CREATE
app.post('/students', async (req, res) => {
  try {
    const student = await Student.create(req.body);
    return res.status(201).json(student);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// READ ALL
app.get('/students', async (_req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    return res.json(students);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
});

// READ ONE
app.get('/students/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  const student = await Student.findById(req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  return res.json(student);
});

// UPDATE
app.put('/students/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!student) return res.status(404).json({ error: 'Student not found' });
    return res.json(student);
  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
});

// DELETE
app.delete('/students/:id', async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid student ID' });
  }
  const student = await Student.findByIdAndDelete(req.params.id);
  if (!student) return res.status(404).json({ error: 'Student not found' });
  return res.json({ message: 'Student deleted', student });
});

if (require.main === module) {
  mongoose
    .connect(MONGODB_URI)
    .then(() => {
      console.log(`Connected to MongoDB: ${mongoose.connection.name}`);
      app.listen(PORT, () => {
        console.log(`Experiment 9 Student REST API running at http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err.message);
      process.exit(1);
    });
}

module.exports = { app, Student };
