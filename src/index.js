import express from 'express'
import {createServer} from 'http'
import {Server } from 'socket.io'
import ChatSocket from '../utils/socket/chat.socket.js'

const app = express()
const server = createServer(app)

const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        credentials: true
    }
})

ChatSocket(io)

server.listen(8080, ()=> console.log(`Server is running on port 8080`))

