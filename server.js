// server.js
const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: {
        origin: "*", // allow all for testing, change later for security
        methods: ["GET", "POST"]
    }
});

// Test route
app.get('/', (req, res) => {
    res.send('Socket.IO server is running!');
});

// Socket.io connection
io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('chatMessage', (msg) => {
        console.log('Message:', msg);
        io.emit('chatMessage', msg); // broadcast
    });

    socket.on('disconnect', () => {
        console.log('A user disconnected');
    });
});

// Listen on Render's provided port
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
