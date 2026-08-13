import { db } from "../../DB/connection.js"
import {createBookCollection,bookModel} from "../../DB/Models/book.model.js"

import authorModel from "../../DB/Models/author.model.js";

export const createCollection= async (req,res) => {
    try{
        await createBookCollection();
        return res.status(201).json({message:"collection created succesfully"})
    }
    catch(error){
        console.log("error creating collecton",error)
        return res.status(500).json({message:"error creating collecton" , error})
    
    }
};



export const create= async (req,res)=>{
    try{
         
        const book= await bookModel.insertOne(req.body);
        return res.status(201).json({message:"book created sucessfuly" , data:{book}})
    }
    catch(error){
        console.log("error creating book" , error);
           if (error.code === 121) {
        return res.status(400).json({
            message: "Title is required and cannot be empty"
        });
    }
        return res.status(500).json({message:"error creating book" , error})
    }


}



export const createAuthor=async(req,res)=>{
   try{
     const author= await authorModel.insertOne(req.body)
     return res.status(201).json({message:"author created succesfully"})
   }
      catch(error){
        console.log("error creating author",error)
        return res.status(500).json({message:"error creating author" , error})
    
    }


}


export const createIndex=(req,res)=>{
    try{
        const index=bookModel.createIndex({title:1})
         return res.status(200).json({message:"index created succesfully"})
   }
      catch(error){
        console.log("error creating index",error)
        return res.status(500).json({message:"error creating index" , error})
    
    }


}
    


export const createMany= async (req,res)=>{
    try{
          if ( req.body.length < 3) {
            return res.status(400).json({
                message: "At least 3 books are required"
            });
        }

        const books= await bookModel.insertMany(req.body)
              return res.status(200).json({message:"books created succesfully"})
   }
      catch(error){
        console.log("error creating books",error)
        return res.status(500).json({message:"error creating book" , error})
    
    }


}
    



export const updateBook=async(req,res)=>{
    try{
        const book= await bookModel.updateOne({title:"future"} , {$set:{
            year:2022

        }})
        return res.status(200).json({message:"book updated successfully", data:{book}})

    }
    catch(error){
        console.log("error updating books",error)
        return res.status(500).json({message:"error updating book" , error})
    
    }


}


export const findBook=async(req,res)=>{
    try{
        const {title}=req.query;
        const book=await bookModel.findOne({title:title});
        return res.status(200).json({message:"book returned successfuly", data:{book}})

    }
      catch(error){
        console.log("error  books",error)
        return res.status(500).json({message:"error  book" , error})
    
    }
}



export const findBooks = async (req, res) => {
    try {
        const { from, to } = req.query;

        const books = await bookModel.find({
            year: {
                $gte: Number(from),
                $lte: Number(to)
            }
        }).toArray();

        return res.status(200).json({
            message: "books found successfully",
            data: { books }
        });

    } catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }
};



export const findByGenre=async(req,res)=>{
    try{
        const {genre}=req.query;
        const book=await bookModel.find({genre: genre}).toArray()
         return res.status(200).json({
            message: "books found successfully",
            data: { book }
        });

    }
    catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }
}


export const skip_limit=async(req,res)=>{
    try{
        const book=await bookModel.find().skip(2).limit(3).sort({year:-1}).toArray()
          return res.status(200).json({
            message: "books found successfully",
            data: { book }
        })

    }
     catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }
}


export const year_int=async(req,res)=>{
    try{
    const book= await bookModel.find({year:{
        $type:"int"
    }}).toArray()
    return res.status(200).json({
            message: "books found successfully",
            data: { book }
        });

    }
  catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }



}


export const execludes_generes=async(req,res)=>{
   try{
     const books=await bookModel.find({genre:{
        $nin:["Horrour" , "Science Fiction"]
    }}).toArray();

     return res.status(200).json({
            message: "books found successfully",
            data: { books }
        });
   }
     catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }



}

export const deleteByYear=async(req,res)=>{
    try{
        const {before}=req.query;
        const book = await bookModel.deleteMany({year:{
        $lt:Number(before)
         }})
          return res.status(200).json({
            message: "books deleted successfully",
            data: { book }
        });
    }
    catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }


}


export const agg1=async(req,res)=>{
    try{
        const books=await bookModel.aggregate([{$match:{year:{$gt:2000}}}, {$sort:{year:-1}}]).toArray();
                return res.status(200).json({
            message: "books found successfully",
            data: { books }
        });

    } catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }
};



export const agg2 = async (req, res) => {
    try {
        const book = await bookModel.aggregate([
            {
                $match: {
                    year: { $gt: 2000 }
                }
            },
            {
                $project: {
                    _id: 0,
                    title: 1,
                    author: 1,
                    year: 1
                }
            }
        ]).toArray();

        return res.status(200).json({
            message: "books found successfully",
            data: { book }
        });

    } catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }
};



export const agg3 = async (req, res) => {
    try {
        const books = await bookModel.aggregate([
            {
                $unwind: "$genres"
            },
            {
                $group: {
                    _id: "$genres",
                    books: { $push: "$title" }
                }
            }
        ]).toArray();

        return res.status(200).json({
            message: "genres grouped successfully",
            data: { books }
        });

    } catch (error) {
        console.log("error books", error);

        return res.status(500).json({
            message: "error finding books",
            error
        });
    }
};


//Q19 ??