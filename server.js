const net = require('node:net');
const server = net.createServer((socket) =>{
    console.log('Client connected');
   if(socket.length > 5){
    socket.end('Too many connections');
}
server.on('error',(err) =>{
    console.error(err)
})
    socket.on('end',()=>{
        console.log('Client disconnected');
    })
})

server.listen(3001,()=>{
    console.log('server listening on port 3001');
})






