import express from "express"

import dotenv from "dotenv"
import cookieParser from "cookie-parser"
import authRoutes from "./routes/auth.js"
import cors from "cors"

dotenv.config();

const app = express();

app.use(cors({
    origin:process.env.CLIENT_URL ||    "http://localhost:5173",
     credentials:true  //enables to send cookies from the frontend to the backend
}))

app.use(cookieParser());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello World")
})

app.use("/api/auth",authRoutes);

const PORT=process.env.PORT || 5000;

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})