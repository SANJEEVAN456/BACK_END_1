const http = require('http');
http.createServer((req, res) => {
    let route = req.url;
    if (route == "/home") {
        res.end("HOME");
    }
    else if (route == "/about") {
        res.end("I am Sanjeevan");
    }
    else if (route == "/contact") {
        res.end("Phone : 5264856845");
    }
    else {
        res.end("Create a Route First");
    }
}).listen(8000);