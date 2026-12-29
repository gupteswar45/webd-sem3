const express = require('express');
const { buildSchema, graphql } = require('graphql');

const app = express();
const PORT = Number(process.env.PORT) || 3004;

app.use(express.json());

// Sample in-memory student records
const students = [
  { id: '1', name: 'Aarav Sharma', course: 'B.Tech CSE', semester: 3 },
  { id: '2', name: 'Priya Menon', course: 'B.Tech IT', semester: 3 },
  { id: '3', name: 'Kabir Malhotra', course: 'B.Tech AI/DS', semester: 3 },
];

// GraphQL Schema
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    course: String!
    semester: Int!
  }

  type Query {
    hello: String
    students: [Student!]!
    student(id: ID!): Student
  }

  type Mutation {
    addStudent(name: String!, course: String!, semester: Int!): Student!
  }
`);

// Root Resolver
const rootValue = {
  hello: () => 'Hello from GraphQL API on Express.js!',
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id) || null,
  addStudent: ({ name, course, semester }) => {
    const newStudent = {
      id: String(students.length + 1),
      name,
      course,
      semester,
    };
    students.push(newStudent);
    return newStudent;
  },
};

// GraphQL Endpoint
app.post('/graphql', async (req, res) => {
  const { query, variables } = req.body || {};
  if (!query) {
    return res.status(400).json({ error: 'GraphQL query is required in request body.' });
  }
  const result = await graphql({
    schema,
    source: query,
    rootValue,
    variableValues: variables,
  });
  return res.status(200).json(result);
});

app.get('/', (_req, res) => {
  res.json({
    message: 'Experiment 4: Basic GraphQL API is running',
    endpoint: 'POST /graphql',
    sampleQuery: '{ hello students { id name course semester } }',
  });
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Experiment 4 GraphQL server running at http://localhost:${PORT}/graphql`);
  });
}

module.exports = { app, schema, rootValue };
