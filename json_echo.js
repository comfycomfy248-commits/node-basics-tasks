const http = require('http');

// Отримуємо порт з аргументів (наприклад, 3000)
const PORT = process.argv[2] || 3000;

const server = http.createServer((req, res) => {
  // Перевіряємо шлях /json-echo та метод POST
  if (req.url === '/json-echo' && req.method === 'POST') {
    let body = '';

    // Збираємо дані
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      // Якщо тіло порожнє -> помилка 400
      if (!body) {
        res.writeHead(400);
        return res.end('Missing body');
      }

      try {
        // Пробуємо розпарсити JSON
        const data = JSON.parse(body);
        
        // Якщо все ок -> повертаємо JSON назад
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(data));
      } catch (e) {
        // Якщо JSON невалідний -> помилка 400
        res.writeHead(400);
        res.end('Invalid JSON');
      }
    });
  } else {
    res.writeHead(404);
    res.end();
  }
});

server.listen(PORT);
