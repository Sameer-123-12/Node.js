const http = require ('http');
const port = process.env.PORT || 3000;
const server = http.createServer((req, res) => {
    res.statusCode = 200;
    console.log(res.url)
    res.hasHeader("Content-Type", 'text/html')
    res.end('<h1>This is my  server</h1> <p> i am realyy enjoying this code</p>');

})
server.listen(port, () => {
    console.log(`server is listing on port ${port}`)

})