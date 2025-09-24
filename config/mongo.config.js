import mongoose from "mongoose"

const url = "mongodb://127.0.0.1:27017/todoDB"

export const connectToMongo = async () => {
    try{
        await mongoose.connect(url);
        console.log("MOngodb is connected")
    }catch(err){
        console.log(err)
    }
}