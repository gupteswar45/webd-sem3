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

  // Ensure the 'students' collection exists in studentDB
  const collections = await mongoose.connection.db.listCollections({ name: 'students' }).toArray();
  if (collections.length === 0) {
    await mongoose.connection.db.createCollection('students');
    console.log('Created collection: students');
  } else {
    console.log('Collection already exists: students');
  }

  // Insert one sample record to confirm write & read
  const sample = await Student.create({ name: 'Aarav Sharma', age: 20, course: 'B.Tech CSE' });
  console.log('Inserted sample student:', {
    id: sample._id.toString(),
    name: sample.name,
    age: sample.age,
    course: sample.course,
  });

  const count = await Student.countDocuments();
  console.log(`Total documents in studentDB.students: ${count}`);

  await mongoose.disconnect();
  console.log('Disconnected from MongoDB.');
}

if (require.main === module) {
  run().catch((err) => {
    console.error('Error:', err.message);
    process.exit(1);
  });
}

module.exports = { run, Student };
