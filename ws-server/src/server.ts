import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import WebSocket, { WebSocketServer } from "ws";

dotenv.config();

const app = express();

app.use(cors());

const PORT = process.env.PORT || 8000;
const httpServer = app.listen(PORT, () => {
  console.log("Server is running on port:", PORT);
});

const wss = new WebSocketServer({ server: httpServer });

wss.on("connection", function connection(ws) {
  ws.on("error", console.error);
  ws.on("message", function message(data) {
    console.log("received: %s", data);
  });
  //Whenever user connects send this
  ws.send("something");
});
