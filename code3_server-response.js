const http = require ('http');  

const user = [  
    {  
        name : 'shravani',  
        age: 10  
    },  
    {  
        name: 'siddhant',  
        age: 5  
    }  
];  
// Define an array of user objects with name and age properties  

http.createServer((req , res)=>{  
    // Create an HTTP server with a callback to handle each request  

    res.setHeader("content-type" , "application/json");  
    // Set the response header to specify JSON as the response type  

    res.write(JSON.stringify(user));  
    // Convert the JavaScript object (user array) into JSON string and send it in the response  

    res.end();  
    // End the response so it can be sent back to the client  
}).listen(4800);  
// Start the server and make it listen on port 4800  
