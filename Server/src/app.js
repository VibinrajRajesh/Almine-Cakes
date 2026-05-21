const dotenv = require("dotenv");
dotenv.config();

require("../config/db");
const express = require("express");
const app = express();


//Port
const PORT = process.env.PORT;

//Middleware
app.use(express.json());

//Routes
app.get("/",(req,res)=>{
    res.send("Server Running");
});

app.listen(PORT, ()=>{
    console.log(`Server running on ${PORT}`);
})