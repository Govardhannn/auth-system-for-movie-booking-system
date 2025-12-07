import express from "express"
const app = express();
import dotenv from "dotenv";
import connectDB from "./config/db.js";
dotenv.config();
connectDB();
const port = 4001;




app.get("/", function(req, res){
    res.status(200).json({
        messge: "This is Home Page"
    })
})




app.listen(port, ()=>{
    console.log(`servers is started ${port}`)
})