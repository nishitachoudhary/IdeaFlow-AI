const express = require("express")
const router = express.Router()
const client = require("../db");
const AppError = require("../utils/AppError");

router.get("/",async(req,res,next)=>{
    try{
        const result = await client.query("Select id,title,description,votes from ideas order by votes desc");
        console.log(result.rows);
        res.status(200).json({
            message:'success',
            data: result.rows
        });
    }catch(e){
        next(new AppError(`Error: ${e}`,500))
    }
})

router.post("/",async(req,res,next)=>{
    try{
        const { title, description } = req.body;
        const query = `Insert into ideas(title,description) values($1,$2) RETURNING *;`
        const result = await client.query(query,[title,description])
        console.log(result);
        res.status(201).json({
            status:'success',
            data:result.rows[0]
        })
    }catch(e){
        next(new AppError(`Something went wrong: ${e.message}`),500)
    }
})

router.patch("/:id/upvote",async(req,res,next)=>{
    try{
        const id = req.params["id"];
        const query = `Update ideas set votes=votes+1 where id=$1 RETURNING *`;
        const result = await client.query(query,[id]);
        console.log(result);
        res.status(204).json({
            status:'success',
            data: result
        })
    }catch(e){
        next(new AppError(`Something went wrong: ${e.message}`),500);
    }
})
   
module.exports = router    