const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'demo-student.txt');

console.log('--- Experiment 2: File CRUD Operations using fs module ---');

// 1. CREATE
fs.writeFileSync(filePath, 'Student Name: Aarav Sharma\nCourse: B.Tech CSE\n', 'utf8');
console.log('1. CREATE: Created demo-student.txt');

// 2. READ
const content1 = fs.readFileSync(filePath, 'utf8');
console.log('2. READ:\n' + content1.trim());

// 3. UPDATE (Append)
fs.appendFileSync(filePath, 'Semester: 3\nStatus: Active\n', 'utf8');
const content2 = fs.readFileSync(filePath, 'utf8');
console.log('3. UPDATE (after append):\n' + content2.trim());

// 4. DELETE
fs.unlinkSync(filePath);
console.log('4. DELETE: Removed demo-student.txt successfully.');
console.log('File exists after delete?', fs.existsSync(filePath));
