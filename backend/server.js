const express = require('express')
const app = express()
require('dotenv').config()


app.get('/',function(req,res){
    res.send("hello")
})



app.listen((process.env.PORT),function(){
    console.log("server is running on 3000");
})