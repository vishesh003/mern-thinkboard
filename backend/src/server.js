import express from "express";
import notesRoutes from "../routes/notesRoutes.js";
import ratelimiter from "../middleware/ratelimiter.js";

import {connectDb} from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

const app=express();
const PORT=process.env.PORT||5001
app.use(cors());
app.use(express.json());//this middleware will parse the json body
app.use(ratelimiter);

connectDb();


app.use("/api/notes",notesRoutes);




app.listen(5001,()=>{
    console.log("Server started on port:5001");
});