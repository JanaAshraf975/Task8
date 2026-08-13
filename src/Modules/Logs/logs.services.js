import { createLogsCollection, logModel } from "../../DB/Models/logs.model.js"



export const createCollection=async (req,res)=>{
    try{
        await createLogsCollection();
        return res.status(201).json({message:"log collection created succesfully"})

    }

    catch(error){
        console.log("error creating author",error)
        return res.status(500).json({message:"error creating author" , error})
    
    }

}


export const createLog=async(req,res)=>{
    try{
        const {book_id,action}=req.body;
        const log=await logModel.insertOne({book_id,action});
        return res.status(201).json({message:"log created successfully" , data:{log}})

        
    }
    catch(error){
        console.log("error creating log",error)
        return res.status(500).json({message:"error creating log" , error})
    
    }
}



