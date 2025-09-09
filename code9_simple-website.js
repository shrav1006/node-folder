const http = require('http');  // import http module
const fs = require('fs');      // import fs module for file handling

http.createServer((req, res) => {
    // if user visits root path "/"
    if (req.url === '/') {
        fs.readFile('htmlfile.html', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500, { "content-type": "text/plain" });
                res.end("Internal server error");
                return;
            }
            // serve HTML file
            res.writeHead(200, { "content-type": "text/html" });
            res.end(data);
        });
    }
    // if user requests CSS file
    else if (req.url === '/style.css') {
        fs.readFile('cssfile.css', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500, { "content-type": "text/plain" });
                res.end("css not found");
                return;
            }
            // serve CSS file
            res.writeHead(200, { "content-type": "text/css" });
            res.end(data);
        });
    }
}).listen(3200, () => {
    console.log("Server running at http://localhost:3200");
});
// server listens on port 3200
// To test, create 'htmlfile.html' and 'cssfile.css' in the same directory
// Access via http://localhost:3200/ in a web browser