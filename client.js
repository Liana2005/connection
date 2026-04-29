const net = require('net');
const client = net.createConnection({port : 3001},() =>{
    console.log('client say hi');
    
})
client.on('data',(data)=>{
    console.log(data.toString());

})

client.on('end',()=>{
    console.log('client left the chat');
})


