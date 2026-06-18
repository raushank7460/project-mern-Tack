const express=require("express");
const cors=require("cors");
const path=require("path");
const ejs=require("ejs");
const method=require("method-override");
const connectDB=require("./config/db");

const dotenv=require("dotenv");
dotenv.config();

const app=express();
//databse
connectDB();

// middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.set('view engine', 'ejs');


// routes

// server
const port=process.env.PORT||5000;
app.listen(port,()=>{
    console.log(`server is running at ${port}`);
    
})
