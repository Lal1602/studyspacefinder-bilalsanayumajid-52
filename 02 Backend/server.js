import http from 'node:http';
import fs from 'node:fs';

const places = JSON.parse(
  fs.readFileSync(new URL('../dataset/03_dataset.json', import.meta.url), 'utf-8')
);

const sendJson = (res, status, data) =>
  res.writeHead(status, { 'Content-Type': 'application/json' }).end(JSON.stringify(data));

export const server = http.createServer((req, res) => {
  const path = req.url.split('?')[0];

  if (req.method === 'GET' && path === '/') {
    return sendJson(res, 200, { message: 'Study Space Finder API', endpoints: ['/places'] });
  }
  if (req.method === 'GET' && path === '/places') {
    return sendJson(res, 200, { total: places.length, data: places });
  }
  return sendJson(res, 404, { error: 'Not Found' });
});

if (process.argv[1]?.endsWith('server.js')) {
  const PORT = process.env.PORT || 3000;
  server.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
}
