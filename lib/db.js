import mongoose from "mongoose";

const mongo_uri = process.env.MONGO_URI

let isConnected = false;

 export async function connectdb(){
    if(isConnected){
        console.log('MongoDB is already connected');
        return;
    }
    try {
        const connect = await mongoose.connect(mongo_uri);
        isConnected = connect.connections[0].readyState === 1;
        console.log("Db Connected")
    } catch (error) {
        console.log(error)
    }
}



