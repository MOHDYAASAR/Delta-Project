const mongoose = require("mongoose");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const initData = require("./data.js");
const Listing = require("../models/listing.js");
main().then(()=>{
console.log("Connection Successful");
}).catch((err)=>{
    console.log(err);
});
async function main(){
    await mongoose.connect(MONGO_URL);
}

const initDB = async()=>{
   await Listing.deleteMany({});
  initData.data =  initData.data.map((obj)=>({...obj,owner:"6885c40c98da57c3a060df07"}));// har object me ek property Owner ke naam se add karta creates new Array original me changes nai karta map fn
   await Listing.insertMany(initData.data);//Because data came in the form of object
   console.log("Data Was Initialised");
}
initDB();