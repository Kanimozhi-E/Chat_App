import mongoose from "mongoose";
import dns from 'dns';

//Function to connect to the mongodb database
export const connectDB = async ()=>{
    try{
    
        dns.setServers(['8.8.8.8', '8.8.4.4']);

        mongoose.connection.on('connected',()=>console.log('Database Connected'))
        await mongoose.connect(`${process.env.MONGO_URI}/chat-app1`)
    }catch(error){
        console.error(error);
    }
}