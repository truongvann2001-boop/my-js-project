const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
app.use(express.static(__dirname)); // cho chạy dashboard.html

const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("message", (msg) => {
        wss.clients.forEach(client => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(msg.toString());
            }
        });
    });
});

server.listen(8080, () => {
    console.log("🚀 Server chạy: http://toolchaybangcom.online:8080");
});