const http = require('http');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/json-nested' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // Перевірка наявності об'єкта user та масиву roles (Edge Cases)
        if (!data.user || !Array.isArray(data.user.roles)) {
          res.writeHead(422);
          return res.end();
        }

        const { name, roles } = data.user;

        // Логіка відповіді
        const responseData = {
          name: name,
          roleCount: roles.length,
          isAdmin: roles.includes('admin') // Перевірка чи є 'admin' у списку
          