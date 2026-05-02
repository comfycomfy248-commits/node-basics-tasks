const http = require('http');

const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  if (req.url === '/json-array' && req.method === 'POST') {
    let body = '';

    req.on('data', chunk => { body += chunk.toString(); });

    req.on('end', () => {
      try {
        const data = JSON.parse(body);

        // Перевірка: чи є вхідні дані об'єктом з масивом 'numbers'
        if (!data || !Array.isArray(data.numbers)) {
          res.writeHead(422);
          return res.end();
        }

        const nums = data.numbers;

        // Перевірка: чи всі елементи масиву є числами
        if (nums.some(n => typeof n !== 'number')) {
          res.writeHead(422);
          return res.end();
        }

        // Розрахунки
        const count = nums.length;
        const sum = nums.reduce((acc, curr) => acc + curr, 0);
        const average = count === 0 ? 0 : sum / count;
        const responseData = {
          count: count,
          sum: sum,
          average: average
        };

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(responseData));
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