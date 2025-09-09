const http = require('http');  
// Import the built-in 'http' module once

http.createServer((req , res) => {  
    // Create an HTTP server with a callback to handle requests and responses  

    res.write("<h1>hello world</h1>");  
    // Write HTML content as the response  

    res.end();  
    // End the response and send it back to the client  
}).listen(4000);  
// Start the server on port 4000
