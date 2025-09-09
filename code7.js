const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    if (req.url === '/') {
        // serve the form.html file
        fs.readFile('./form.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500, { "content-type": "text/plain" });
                res.end("Internal server error");
                return;
            }
            res.writeHead(200, { "content-type": "text/html" });
            res.end(data);
        });
    } 
    else if (req.url === '/submit') {
        // handle form submission
        res.writeHead(200, { "content-type": "text/html" });
        res.end("<h1>Form submitted</h1>");
    } 
    else {
        // handle unknown routes
        res.writeHead(404, { "content-type": "text/html" });
        res.end("<h1>404 Page Not Found</h1>");
    }
}).listen(3200, () => {
    console.log("Server running at http://localhost:3200");
});
