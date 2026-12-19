const fs = require ("fs/promises");

async function  writeFileExample() {
  try {
    await fs.writeFile('demo.txt' , "hello world");
    console.log("succes");
  }
  catch(err){
    console.log("error" , err)
  }
}
writeFileExample();
async function readFileExample(){
    try {
        const data = await fs.readFile('demo.txt' , "utf8");
        console.log("succes" , data);
    }
    catch (err) {
        console.log("error" , err);
    }
}
readFileExample();