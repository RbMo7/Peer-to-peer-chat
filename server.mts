import {createServer} from 'node:http';
import next from 'next';
import {Server} from 'socket.io';

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || 'localhost';
const port = parseInt(process.env.PORT || '3000', 10);

const app = next({dev, hostname, port});
const handle = app.getRequestHandler();

app.prepare().then(() => {
    const httpServer = createServer(handle);
    const io = new Server(httpServer);
    
    io.on('connection', (socket) => {
        console.log('New client connected:', socket.id);

        socket.on("join-room", ({room, username}: {room: string, username: string}) => {
            socket.join(room);
            console.log(`${username} joined room: ${room}`);
            socket.to(room).emit("system-message", {
                message: `${username} has joined the room ${room}`,
            });
        });

        socket.on("message", ({room, message, username}: {room: string, message: string, username: string}) => {
            console.log(`Message from ${username} in room ${room}: ${message}`);
            socket.to(room).emit("message", {
                sender: username,
                message: message
            })
        });

        socket.on("disconnect", () => {
            console.log('Client disconnected:', socket.id);
        })
    })

    httpServer.listen(port, () => {
        console.log(`> Ready on http://${hostname}:${port}`);
    });
});