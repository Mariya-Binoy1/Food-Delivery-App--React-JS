import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import foodRouter from "./routes/foodRoute.js";



const app = express(); 
const port = 4000; 
/* // app config----initialize app
defining port number for server*/


app.use(express.json()); 
app.use(cors()); //
/*//middleware----whenever a request is send from frontend to backend it wil be parsed by json 
access backend from any frontend*/

connectDB();

//api endpoint
app.use("/api/food",foodRouter)

app.get("/", (req, res) => {
  res.send("API Working");
}); //http method to request data from server


app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
}) //starts the server and listens for incoming requests the port, prints a confirmation message

//mongodb+srv://mariyabinoy:mariyabinoy#8110296@cluster0.fqmuypt.mongodb.net/?