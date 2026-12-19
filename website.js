const http = require('http')
const fs = require('fs')


const port = process.env.PORT||3000;
const server = http.createServer((req, res) => {
    
    res.statusCode = 200;
    res.setHeader('Content-Type', 'text/html')
    console.log(req.url)

    if( req.url == '/'){
    res.end('<h1>This is Nexcypher</h1> <p> Hey this is way to rock the world</p>');
}else if( req.url == '/about'){
    res.end('<h1>About</h1> <p> Hey this  about</p>');
}else if( req.url == '/hello'){
    const data = fs.readFileSync('index.html')
    res.end(data.toString());
}
else{
    res.statusCode=404;
     res.end('<h1>Not Found</h1> <p> the srver is not found</p>');
}
})

server.listen(port, () => {
    console.log(`Server is listioning on port ${port}`)
});