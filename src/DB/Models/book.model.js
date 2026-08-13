import { bsonType } from "bson";
import { db } from "../connection.js";
export const createBookCollection= async()=>{
    return await db.createCollection("book" , {
        validator:{
              $jsonSchema: {
                bsonType: "object",
                required:["title"],
                properties:{
                    "title":{
                        bsonType:"string",
                        minLength:1
                    }
                }
                 
        
        
              }
       



    }
}
)
}

export const bookModel=db.collection("book")

