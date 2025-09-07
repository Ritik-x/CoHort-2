// import express, { text } from "express";
// import "dotenv/config";
// import { createServer } from "http";

// import { Server } from "socket.io";
// import generateMessage from "./config/ai.js";
// const app = express();

// const port = process.env.PORT || 3000;

// const httpServer = createServer(app);

// const chathistory = [];
// const io = new Server(httpServer, {
//   /* options */
// });

// io.on("connection", (socket) => {
//   console.log("user connected");

//   socket.on("disconnect", () => {
//     console.log("disconnect");
//   });

//   socket.on("message", async (data) => {
//     chathistory.push({
//       role: "user",
//       parts: [{ text: data }],
//     });
//     console.log(data);

//     const received = await generateMessage(chathistory);
//     chathistory.push({
//       role: "model",
//       parts: [{ text: received }],
//     });
//     socket.emit("reply", received);
//     console.log(received);
//   });
// });
// httpServer.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });

// app.get("/", (req, res) => {
//   res.send("Hello World!");
// });

import express from "express";
import "dotenv/config";
import { createServer } from "http";
import { Server } from "socket.io";
import generateMessage from "./config/ai.js";

const app = express();
const port = process.env.PORT || 3000;

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: " http://localhost:5173",
  },
});

io.on("connection", (socket) => {
  console.log("user connected");

  socket.on("disconnect", () => {
    console.log("disconnect");
  });

  socket.on("message", async (data) => {
    console.log("User msg =>", data);

    try {
      const received = await generateMessage(data);
      socket.emit("reply", received);
    } catch (err) {
      console.error("AI Error:", err.message);
      socket.emit("reply", "Error generating reply.");
    }
  });
});

httpServer.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

app.get("/", (req, res) => {
  res.send("Hello World!");
});
