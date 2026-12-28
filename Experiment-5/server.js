const http = require('http');

const PORT = Number(process.env.PORT) || 3005;

// In-memory store for demonstrating GET, POST, PUT, DELETE
let items = [
  { id: 1, title: 'Learn Node.js', status: 'done' },
  { id: 2, title: 'Build REST Routes', status: 'in-progress' },
];
let nextId = 3;

function sendJson(res, statusCode, payload) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(payload, null, 2));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (err) {
        reject(new Error('Invalid JSON body'));
      }
    });
  });
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (url === '/' && method === 'GET') {
    return sendJson(res, 200, {
      message: 'Experiment 5: Node.js GET, POST, PUT, DELETE API',
      routes: ['GET /items', 'POST /items', 'PUT /items/:id', 'DELETE /items/:id'],
    });
  }

  // GET /items
  if (url === '/items' && method === 'GET') {
    return sendJson(res, 200, { count: items.length, items });
  }

  // POST /items
  if (url === '/items' && method === 'POST') {
    try {
      const body = await parseBody(req);
      if (!body.title) return sendJson(res, 400, { error: 'Field "title" is required' });
      const newItem = { id: nextId++, title: body.title, status: body.status || 'pending' };
      items.push(newItem);
      return sendJson(res, 201, { message: 'Item created', item: newItem });
    } catch (err) {
      return sendJson(res, 400, { error: err.message });
    }
  }

  // Match /items/:id
  const match = url.match(/^\/items\/(\d+)$/);
  if (match) {
    const id = Number(match[1]);
    const index = items.findIndex((i) => i.id === id);

    // PUT /items/:id
    if (method === 'PUT') {
      if (index === -1) return sendJson(res, 404, { error: 'Item not found' });
      try {
        const body = await parseBody(req);
        items[index] = {
          ...items[index],
          title: body.title ?? items[index].title,
          status: body.status ?? items[index].status,
        };
        return sendJson(res, 200, { message: 'Item updated', item: items[index] });
      } catch (err) {
        return sendJson(res, 400, { error: err.message });
      }
    }

    // DELETE /items/:id
    if (method === 'DELETE') {
      if (index === -1) return sendJson(res, 404, { error: 'Item not found' });
      const [removed] = items.splice(index, 1);
      return sendJson(res, 200, { message: 'Item deleted', item: removed });
    }
  }

  return sendJson(res, 404, { error: 'Route not found' });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Experiment 5 Node.js CRUD server running at http://localhost:${PORT}`);
  });
}

module.exports = server;
