import { Server } from "socket.io";
import http from "http";

let io: Server;
const userSockets = new Map<string, string>();

export const initSocket = (server: http.Server) => {
  io = new Server(server, {
    cors: { origin: "http://localhost:5173" },
  });

  io.on("connection", (socket) => {
    const userId = socket.handshake.query.userId as string;

    if (userId) {
      userSockets.set(userId, socket.id);
      console.log(`User ${userId} connected on socket ${socket.id}`);
    }

    socket.on("disconnect", () => {
      userSockets.delete(userId);
    });
  });

  return io;
};

export const emitNotification = (recipientId: string, data: any) => {
  const socketId = userSockets.get(recipientId);

  if (socketId) {
    io.to(socketId).emit("NEW_NOTIFICATION", data);
  }
};
