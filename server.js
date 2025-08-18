const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Simple status message if you visit Render URL directly
app.get('/', (req, res) => {
  res.send("✅ Socket.IO Notifications Server is running");
});

// store usernames
const users = {};

io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  // listen for username
  socket.on('registerUser', (username) => {
    users[socket.id] = username;
    console.log(`🔑 User registered: ${username}`);
    socket.emit('notification', { message: `Welcome ${username} 🎉 You are connected!` });
  });

  // listen for notifications from client
  socket.on('sendNotification', (data) => {
    const username = users[socket.id] || "Anonymous";
    const message = `${username}: ${data.message}`;
    io.emit('notification', { message });
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
    delete users[socket.id];
  });
});

// Render gives us PORT
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
