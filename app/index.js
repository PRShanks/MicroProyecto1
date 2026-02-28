const http = require('http');
const os = require('os');
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end('Respuesta desde el servidor: ' + os.hostname());
});
server.listen(3000, () => {
  console.log('Servidor corriendo en el puerto 3000');
});
