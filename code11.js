const express = require('express');   // import express library
const app = express();                // create an express app

// middleware function
function age (req, res, next) {
    // if the query parameter "age" is less than 18 OR not provided
    if (req.query.age < 18 || req.query.age === undefined) {
        // deny access and send response
        return res.send('<h1>you are not allowed to access this page</h1>')
    }
    else {
        // if age is valid, log message
        console.log('you are allowed to access this page');
    }

    // this line runs every time middleware is executed
    console.log('this is age middleware');

    // pass control to the next middleware/route handler
    next();
}

// apply middleware globally (runs for all routes)
app.use(age);

// "/" route
app.get('/', (req, res) => {
    res.send('<h1>home page</h1>')
})

// "/login" route
app.get('/login', (req, res) => {
    res.send('<h1>login page</h1>')
})

// "/signup" route
app.get('/signup', (req, res) => {
    res.send('<h1>signup page</h1>')
})

// start server on port 3002
app.listen(3002)

