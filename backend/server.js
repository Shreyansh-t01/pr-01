const express = require('express')
const mongoose = require('mongoose');
const router = express.Router()
const authRoutes = require('./routes/authRoutes')
const userInfo = require('./models/UserSchema')

const app = express()
require('dotenv').config()

app.use(express.json())
app.use(express.urlencoded({extended:true}))

mongoose.connect(process.env.MONGODBURL)
.then(()=>{
    console.log("mongodb connected")

})
.catch((err)=>{
    console.log(err.message);
})

//problem :- yeh bar bar call karke db me username and password store kara de rha hai



app.use('/',authRoutes)




app.listen((process.env.PORT),function(){
    console.log("server is running on 3000");
})