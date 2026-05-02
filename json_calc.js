const http = require('http');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/json-calc' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk.toString(); });
    req.on('end', () => {
      try {
        const data = JSON.parse(body);
        const { a, b, operation } = data;

        // Перевірка на наявність полів (Edge Case: Missing fields -> 422)
        if (typeof a !== 'number' || typeof b !== 'number' || !operation) {
          res.writeHead(422);
          return res.end();
        }

        let result;
        switch (operation) {
          case 'add':
            result = a + b;
            break;
          case 'subtract':
            result = a - b;
            break;
          case 'multiply':
            result = a * b;
            break;
          case 'divide':
            // Перевірка на ділення на нуль (Edge Case -> 400)
            if (b === 0) {
              res.writeHead(400);
              return res.end();
            }
            result = a / b;
            break;
          default:
            // Невідома операція (Edge Case -> 400)
            res.writeHead(400);
            return res.end();
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ result }));
      } catch (e) {
        res.writeHead(422);
        res.end();
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT);