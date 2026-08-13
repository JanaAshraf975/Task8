
import { bookRouter , logsRouter } from "./Modules/index.js";
import dotenv from "dotenv";
import {resolve} from "node:path";

dotenv.config({path:resolve(`./config/dev.env`)});
import {connectDB} from "./DB/connection.js";

export const bootstrap=async(app,express)=>{
    app.get("/",(req,res)=>{
    return res.json({mesaage:"hello task 8"})
})
     app.use(express.json());
     app.use("/collection" , bookRouter)
     app.use("/logs" , logsRouter)
     await connectDB();
    
}
