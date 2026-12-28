import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { createServer } from "http";
import { Server } from "socket.io";

import busRouter from "./routes/busRouter";

dotenv.config();

// 1. Initialise Express
const app = express();

// 2. Initialise HTTP server
const server = createServer(app);

// 3. Initialise Socket.IO
const io = new Server(server, {
  cors: {
    origin: process.env.FRONTEND_ORIGIN,
  },
});

app.use(cors());
app.use(express.json());

app.use("/api/bus", busRouter);

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend is running",
  });
});

io.on("connection", (socket) => {
  console.log("Frontend connected:", socket.id);

  socket.on("disconnect", () => {
    console.log("Frontend disconnected:", socket.id);
  });
});


const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});