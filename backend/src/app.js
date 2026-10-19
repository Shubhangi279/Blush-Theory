const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
//console.log(typeof express);
require('../database/db.js');
//connecting mongodb databases as a custom module
//prepare schema to perform crud operation with collection

//schema
const Schema = mongoose.Schema;
const userSchema = new Schema({
    name:String,
    age:Number,
    place:String
});
//connect to collection
const userModel = mongoose.model('students', userSchema);
 
const app = express();
//console.log(app);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cors());

// Set EJS as the view engine
app.set('view engine', 'ejs');

app.get("/api/users", async (req,res)=>{
    try{
        //fetch data
        let result = await userModel.find({});
        res.status(200).json({"dataset":result})
    }
    catch(err){
        console.log(err);
        res.status(401).json({"message":err})
    }
});

app.post("/api/users", async (req, res) => {
    try {
        let result = await userModel.create(req.body);

        res.status(201).json({
            message: "User added",
            dataset: result
        });
    }
    catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

app.delete("/api/users/:userid", async(req, res) => {
    console.log(req.params);
    try{
        await userModel.findByIdandDelete(req.params.userid);
        res.status(200).json({"message":"user deleted"})
    }
    catch(err){
        res.status(500).json({"error":err})
    }
});

app.put("/api/users/:userid", async(req,res)=>{
    console.log(req.params);
    console.log(req.body);
    try{
        await userModel.findByIdAndUpdate(req.params.userid, req.body)
        res.status(200).json({"message":"user updated"})
    }
    catch(err){
        res.status(500).json({"error":err})
    } 
});

//show views
//npm i ejs
//https://localhost:9900/show
app.get("/add", (req,res)=>{
    res.render("addrecord.ejs")
});

app.get("/show", async (req,res)=>{
    try{
        let result = await userModel.find();
        res.render("showdata.ejs", {dataset:result})
    }
    catch(err){
        res.status(500).json({"error":err})
    }
});

app.post("/user-action", async(req,res)=>{
    console.log(req.body);
    try{
        let result = await userModel.create(req.body);
        res.redirect("/show");
    }
    catch(err){
        res.start(500).json({"error":err})
    }
})


app.listen(9900, ()=>{
    console.log('server started');
});
