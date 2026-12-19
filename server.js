const http = require ('http');
let age = 25;
const server = http.createServer((req,res)=>{
   res.writeHead(200 , {'Content-Type' : "text/html"});
   res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>home page</title>
</head>
<body>
    <h1> My age is ${age}</h1>
</body>
</html>`)
   res.end();
})
server.listen(3000,()=>{
    console.log("server is listening on port 3000");
})