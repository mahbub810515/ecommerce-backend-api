require("dotenv").config()
const express = require("express");
const app =express();
const port = process.env.PORT;

http://localhost:8080/
app.use("/",require('./route/index'))

app.listen(port,()=>{
    console.log(`server stated successfully at ${port}`)
})