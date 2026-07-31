import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb://himanshumishra10465_db_user:Rajababumonu@ac-ra81og7-shard-00-00.ynkupgr.mongodb.net:27017,ac-ra81og7-shard-00-01.ynkupgr.mongodb.net:27017,ac-ra81og7-shard-00-02.ynkupgr.mongodb.net:27017/?ssl=true&replicaSet=atlas-nuthga-shard-0&authSource=admin&appName=Cluster0/food-del').then(()=>console.log("DB Connected"));
   
}


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.