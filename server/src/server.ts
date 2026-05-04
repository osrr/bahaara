import config from "./shared/config/config.ts";
import app from "./app.ts";
import http from "http";
import { initSocket } from "./shared/lib/socket.ts";

const server = http.createServer(app);

initSocket(server);

server.listen(config.port, () => {
  console.log(
    `🚀 Server & Sockets running on: http://localhost:${config.port}/`,
  );
});
