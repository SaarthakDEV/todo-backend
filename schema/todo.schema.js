import mongoose from "mongoose";

const todoScehma = new mongoose.Schema({
    task: {
        type: String,
        required: true,
        unique: true
    },
    isCompleted: {
        type: Boolean,
        required: true,
        default: false
    },
    createdAt: {
        type: Date,
        required: true
    }
})

const todoModel = new mongoose.model('todo', todoScehma);
export default todoModel;