import "dotenv/config"
import express from "express"
import cors from "cors";

const app=express();

const port=process.env.PORT||4000;

app.use(cors({origin:process.env.FRONTEND_URL} ));

app.use(express.json());

app.get("/home",(req,res)=>{
    res.json("hello this is server")
})




app.listen(port,()=>{
    console.log({message:`server is running here satyawan ji ${port}`});
    
});

