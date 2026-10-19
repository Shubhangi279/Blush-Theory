//custom module to connect mongodb database
//npm install mongoose
const mongoose = require('mongoose');

mongoose
    .connect('mongodb://127.0.0.1:27017/cdac')
    .then(()=>
    {
        console.log("Connceted to MongoDB");
    })
    .catch((err)=>{
        console.log("MongoDB error:", err.message);
    });