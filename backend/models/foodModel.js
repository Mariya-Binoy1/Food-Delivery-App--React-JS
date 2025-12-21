import mongoose from "mongoose";    //Mongoose is a library that Connect Node.js to MongoDB

const foodSchema=new mongoose.Schema({
    name:{type:String,required:true},
    description:{type:String,required:true},
    price:{type:Number,required:true},
    image:{type:String,required:true},
    category:{type:String,required:true}

})
/*A schema is a blueprint of your data that defines how each food item should look in the database. */

const foodModel = mongoose.models.food || mongoose.model("food",foodSchema)
/*Checks if a model named food already exists
If yes → reuse it,If no → create a new model
Prevents errors during hot reload or nodemon restarts */

export default foodModel;