const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

// Allow all CORS so TrebEdit can connect
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Simple message when hitting Render URL in a browser
app.get('/', (req, res) => {
  res.send("✅ Socket.IO Notifications Server is running");
});

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // Send welcome notification
  socket.emit('notification', { message: 'Welcome 🎉 You are connected to Render server!' });

  // Listen for client event
  socket.on('sendNotification', (data) => {
    io.emit('notification', data); // Broadcast to everyone
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// Render gives PORT
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
