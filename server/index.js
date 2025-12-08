import express, { urlencoded } from "express"
const app = express();
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/auth.route.js"
dotenv.config();
connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const port = 4001;
app.use("/auth",authRoutes)




app.get("/", function(req, res){
    res.status(200).json({
        messge: "This is Home Page"
    })
})




app.listen(port, ()=>{
    console.log(`servers is started ${port}`)
})