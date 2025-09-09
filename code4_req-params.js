const http = require('http');  

http.createServer((req, res) => {  
    // Create an HTTP server with a callback to handle requests and responses  

    console.log(req.method);  
    // Log the HTTP request method to the console  

    res.setHeader("content-type" , "text/html");  
    // Set the response header to tell the browser the content is HTML  

    if(req.url === '/'){  
        // If the request URL is '/', serve the home page  
        res.write("<h1>home page</h1>")  
    }  
    else if(req.url === '/login'){  
        // If the request URL is '/login', serve the login page  
        res.write("<h1>login page</h1>")  
    }  
    else{  
        // For any other URL, serve the error page  
        res.write("<h1>error page</h1>")  
    }  

    res.end();  
    // End the response to send it back to the client  
}).listen(5000);  
// Make the server listen on port 5000  
