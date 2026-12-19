const https = require ("https");
const fetch = require('node-fetch');
const axios = require('axios');

// https.get('https://jsonplaceholder.typicode.com/posts',(res) => {
//      let data = '';
//      res.on('data',(chunk)=>{
//         data += chunk;
//      })
//      res.on('end', () => {
//         console.log("api fetch data",JSON.parse(data));
//      }).on('error',(err)=>{
//         console.log("error" ,err.message);
//      })
// })

// async function fetchdata() {
//     try{
//        const response = await fetch('https://jsonplaceholder.typicode.com/posts');
//        const data = await response.json();
//        console.log("api response" , data);



//     }catch(err){
//         console.log ("error",err);
//     }
//     fetchdata();
//}
async function fetchdata() {
    try{
       const response = await axios.get('https://jsonplaceholder.typicode.com/posts');
      console.log("api response", response.data);

    }catch(err){
        console.log ("error",err);
    }};
    fetchdata();