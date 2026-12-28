require('dotenv').config();
const mongoose = require('mongoose');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/studentDB';

const studentSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    age: { type: Number, required: true },
    course: { type: String, required: true, trim: true },
  },
  { collection: 'students', timestamps: true, versionKey: false }
);

const Student = mongoose.model('Student', studentSchema);

async function run(uri = MONGODB_URI) {
  await mongoose.connect(uri);
  console.log(`Connected to database: ${mongoose.connection.name}`);

  // Reset collection for reproducible demo output
  await Student.deleteMany({});

  // 1. CREATE - Insert 5 students
  const inserted = await Student.insertMany([
    { name: 'Aarav Sharma', age: 19, course: 'B.Tech CSE' },
    { name: 'Priya Menon', age: 21, course: 'B.Tech IT' },
    { name: 'Kabir Malhotra', age: 22, course: 'B.Tech AI/DS' },
    { name: 'Neha Verma', age: 20, course: 'B.Tech ECE' },
    { name: 'Rohan Desai', age: 23, course: 'B.Tech ME' },
  ]);
  console.log(`\n1. INSERT: Inserted ${inserted.length} students.`);

  // 2. READ - Find students older than 20
  const olderThan20 = await Student.find({ age: { $gt: 20 } }).select('name age course -_id');
  console.log('\n2. FIND (age > 20):');
  console.log(olderThan20.map((s) => `${s.name} (age ${s.age}, ${s.course})`));

  // 3. UPDATE - Update Aarav Sharma's age from 19 to 21
  const updated = await Student.findOneAndUpdate(
    { name: 'Aarav Sharma' },
    { $set: { age: 21 } },
    { new: true }
  );
  console.log(`\n3. UPDATE: Updated ${updated.name}'s age to ${updated.age}.`);

  // 4. DELETE - Delete Rohan Desai
  const deleted = await Student.findOneAndDelete({ name: 'Rohan Desai' });
  console.log(`\n4. DELETE: Deleted ${deleted.name}.`);

  // 5. FINAL LIST
  const remaining = await Student.find().select('name age course -_id');
  console.log(`\n5. REMAINING STUDENTS (${remaining.length}):`);
  console.log(remaining.map((s) => `${s.name} (age ${s.age}, ${s.course})`));

  await mongoose.disconnect();
  console.log('\nDisconnected from MongoDB.');
}

if (require.main === module) {
  run().catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
}

module.exports = { run, Student };
