import mongoose from "mongoose";

export const connectDB=async()=>{
    await mongoose.connect('mongodb+srv://mariyabinoy:mariyabinoy8110296@cluster0.fqmuypt.mongodb.net/food-delivery').then(()=>console.log("DB Connected"));
}

/* await - Wait until the database connection is complete before moving on 
async - handle operations that take time (like connecting to a database)
*/
