const http = require('http');  

const arg = process.argv;  
// 'process.argv' captures command line arguments passed when running the file  

const port = arg[2] || 3000;  
// Use the 3rd argument from terminal as the port number, otherwise default to 3000  

http.createServer((req,res)=>{  
    // Create an HTTP server with a callback function that handles requests and responses  

    res.write('test input from terminal')  
    // Write a response message to the client  

    res.end()  
    // End the response so it can be sent  
}).listen(port)  
// Make the server listen on the specified port  
