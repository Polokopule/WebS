const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

// When a user connects
io.on('connection', (socket) => {
  console.log('A user connected:', socket.id);

  // Example: Send welcome notification
  socket.emit('notification', { message: 'Welcome! You are connected 🎉' });

  // Listen for an event from the client
  socket.on('sendNotification', (data) => {
    // Broadcast to all users
    io.emit('notification', data);
  });

  socket.on('disconnect', () => {
    console.log('A user disconnected:', socket.id);
  });
});

server.listen(3000, () => {
  console.log('🚀 Server running on http://localhost:3000');
});
