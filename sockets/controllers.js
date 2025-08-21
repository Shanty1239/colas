module.exports = (io) => {
    let usuarios = [];

    io.on('connection', (socket) => {
        console.log('Cliente conectado:', socket.id);

        socket.emit('lista-usuarios', usuarios);

        socket.on('nuevo-usuario', (usuario) => {
            console.log("Nuevo usuario recibido:", usuario);
            usuarios.push(usuario);
            io.emit('lista-usuarios', usuarios); 
        });

        socket.on('usuario-listo', (id) => {
            usuarios = usuarios.filter(u => u.id !== id);
            io.emit('lista-usuarios', usuarios);
        });

        socket.on('disconnect', () => {
            console.log('Cliente desconectado:', socket.id);
        });
    });
};
