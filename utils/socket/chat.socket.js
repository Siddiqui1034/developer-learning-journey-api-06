// const ChatSocket = (io) => {
//     io.on("connection", (client) => {
//         console.log('client connected with id:', client.id)

//         client.on("disconnect", () => {
//             console.log("client disconnected with id:", client.id)
//         })
//     })
// }
// export default ChatSocket;

// on button click client will send message to server and server will reply to client with a message
const ChatSocket = (io) => {
    io.on("connection", (client) => {
        client.on("message", (data) => {
            console.log("received message from client:", data)

            client.emit("reply", "hello dear client")
        })
    })
}

export default ChatSocket;