const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3006;
const publicDir = path.join(__dirname, 'public');

app.use(express.static(publicDir));

app.get('/', (_req, res) => {
  res.sendFile(path.join(publicDir, 'home.html'));
});

app.get('/about', (_req, res) => {
  res.sendFile(path.join(publicDir, 'about.html'));
});

app.get('/contact', (_req, res) => {
  res.sendFile(path.join(publicDir, 'contact.html'));
});

app.use((_req, res) => {
  res.status(404).send('<h1>404 - Page Not Found</h1><a href="/">Go Home</a>');
});

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Experiment 6 Express HTML server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
