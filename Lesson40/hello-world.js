import http from 'node:http';

const hostname = '127.0.0.1';
const port = 7000;

const server = http.createServer((req, res) => {

  const requestUrl = req.url;

  console.log('Request received!', requestUrl);

  res.statusCode = 200;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify({greeting: 'Hello world!'}))
});


server.listen(port, hostname, () => {
  console.log(`Server is running on http://${hostname}:${port}`);
});