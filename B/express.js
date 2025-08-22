import axios from 'axios';
import express from 'express';
import cors from "cors";
const app1 = express();
app1.use(cors());

app1.get("/api/products",async(req,res)=>{
  const response = await axios.get("https://fakestoreapi.com/products")
  res.send(response.data);
})

app1.listen(3000,()=>{
    console.log("Server is running on port 3000");
    console.log("API endpoint: http://localhost:3000/");
})
