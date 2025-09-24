import mongoose from "mongoose";
import todoModel from "../schema/todo.schema.js";

export const fetchTodo = async (req, res) => {
    try{
    const currentDate = new Date().toDateString();
    const data = await todoModel.find({
        createdAt: currentDate
    })
    return res.status(200).json({
        success: true,
        data
    })
}catch(err){
    return res.status(500).json({
        success: false
    })
}
}

export const postTodo = async (req, res) => {
    const { text, status } = req.body;
    console.log(text, status)
    try{
        const newTodo = new todoModel({
            task: text,
            isCompleted: status,
            createdAt: new Date().toDateString()
        })
        const savedTodo = await newTodo.save();
        return res.status(201).send({
            sucsess: true
        })

    }catch(err){
        return res.status(500).json({
            success: false
        })
    }

}

export const updateTask = async (req,res) => {
    try{
        const { id } = req.params;
    const data = await todoModel.findByIdAndUpdate(new mongoose.Types.ObjectId(id), {
        $set: {
            isCompleted: true
        }
    })
    return res.status(203).json({
        success: true
    })
}catch(err){
    return res.status(500).json({
        success: false
    })
}
}