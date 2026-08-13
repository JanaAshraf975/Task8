import dotenv from "dotenv";
import {resolve} from "node:path";

dotenv.config({path:resolve(`./config/dev.env`)});
import { MongoClient } from "mongodb";

export const client=new MongoClient(process.env.DB_URL);
export const db=client.db("Task8");
export const connectDB=async()=>{
    try{
        await client.connect();
        console.log("MongoDB connected sucessfully!")

    }
    catch(error){
        console.log("MongoDB cannot connect")
    }
}