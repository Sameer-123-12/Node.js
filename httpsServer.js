
const https = require('https');
const fs = require('fs');

// Read private key and certificate
const options = {
    key: fs.readFileSync('./certificates/privatekey.pem'),
    cert: fs.readFileSync('./certificates/certificate.pem')
};

// Create HTTPS server
const server = https.createServer(options, (req, res) => {

    console.log(req.url);

    res.writeHead(200, {
        'Content-Type': 'text/html'
    });

    if (req.url === '/') {
        res.end('<h1>Welcome to my HTTPS Server!</h1>');
    }
    else if (req.url === '/about') {
        res.end('<h1>This is About Page</h1>');
    }
    else {
        res.writeHead(404);
        res.end('<h1>404 Page Not Found</h1>');
    }

});

// Start server
server.listen(3000, () => {
    console.log('HTTPS Server running at https://localhost:3000');
});
