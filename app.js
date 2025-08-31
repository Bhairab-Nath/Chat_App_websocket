const http = require('http')
const express = require('express')
const { Server } = require('socket.io');

const app = express()
const server = http.createServer(app)
const io = new Server(server);
const PORT = 9000
app.set("view engine","ejs")


app.get('/',(req,res)=>{
    res.render("index")
})


io.on('connection', (socket) => {
//   console.log('a user connected '+ socket.id);
  socket.on("user-message", (data)=>{
    io.emit("message", data)
  })
});

server.listen(PORT,()=>{
    console.log(`Server started at port ${PORT}`)
})