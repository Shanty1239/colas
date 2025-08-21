const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, 'public')));

require('./sockets/controllers')(io);

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/admin.html'));
});

app.get('/cliente', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/cliente.html'));
});

app.get('/pantalla', (req, res) => {
    res.sendFile(path.join(__dirname, 'public/pantalla.html'));
});


const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 servidor corriendo en http://localhost:${PORT}`);
});
