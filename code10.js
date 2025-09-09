const express = require('express');   // import the express library
const app = express();                // create an express application

app.listen(3400)                      // start the server on port 3400

//console.log(app);                   // (optional) log the app object for debugging

//  define a route for "/"
// when someone visits http://localhost:3400/
app.get('/', (req, res) => {
    res.send('hello from express')    // send response text
})

// define a route for "/about"
// when someone visits http://localhost:3400/about
app.get('/about', (req, res) => {
    res.send('about page')            // send response text
})
