const http = require ('http');

http.createServer((req , res)=>{
    // Set response header to return HTML content
    res.writeHead(200,{"content-type":"text/html"});

    // If the URL is the root path ("/"), show the form
    if(req.url === '/' ){
        res.write(`<form action = "/submit" method="POST">
            <input type="text" name="username" placeholder="enter username"/>
            <input type="password" name="password" placeholder="enter password"/>
            <button>submit</button>
        </form>`)
    }
    // If the URL is "/submit", display form submission message
    else if (req.url === '/submit'){
        res.write("<h1>form submitted</h1>")
    }

    // End the response
    res.end();
}).listen(4900); // Server listens on port 4900
