const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "application/json; charset=utf-8"
  });

  res.end(JSON.stringify({
    message: "Smart Team Task Manager API",
    status: "running"
  }));
});

server.listen(3000, "0.0.0.0", () => {
  console.log("Server running on port 3000");
});
