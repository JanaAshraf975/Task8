import { db } from "../connection.js";

export const createLogsCollection=async()=>{
    return await db.createCollection("logs" , {
        capped:true,
        size:1024*1024
    })
    
}

export const logModel=db.collection("logs");