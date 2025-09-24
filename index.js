import express from "express";
import cors from "cors";
import { connectToMongo } from "./config/mongo.config.js";
import { fetchTodo, postTodo, updateTask } from "./controllers/todo.controller.js";

const app = express();
app.use(cors());
app.use(express.json())


app.get("/", fetchTodo)
app.post('/', postTodo)
app.put('/:id', updateTask)



app.listen(5000, async () => {
    await connectToMongo();
    console.log("Server is listening on port 5000")
})
