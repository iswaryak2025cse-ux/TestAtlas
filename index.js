const express = require('express')
const mongoose = require('mongoose')
require('dotenv').config();

let app = express()
app.use(express.json())

let userSchema = mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name Is Required"],
        minlength:[3,"Atleast 3 characters needed"]
    },
    age:{
        type:Number,
        required:[true,"Age Is Required"],
        min:[16,"Minimum age should be 16"]
    },
    email:{
        type:String,
        unique:[true,"Email Already Registered"],
        required:[true,"Email Is Required"]
    },
    password:{
        type:String,
        required:[true,"Password Is Required"],
        minlength:[3,"Minimum 8 characters are required"]
    }
},{timestamps:true})

let userModel = mongoose.model("users",userSchema);

app.post("/register",(req,res)=>{
    let body = req.body;
    userModel.create(body)
    .then(()=>res.send("User Registered"))
    .catch((err)=>console.log(err))
})

app.get("/users",(req,res)=>{
    userModel.find()
    .then((data)=>res.send(data))
    .catch((err)=>console.log(err))
})


mongoose.connect(process.env.MONGO_URI)
.then(()=>{
    console.log("Atlas Database Connected")
})
.catch((err)=>{
    console.log(err)
})

app.listen(process.env.PORT||3000,()=>{
    console.log("Server is Running on port 3000")
})