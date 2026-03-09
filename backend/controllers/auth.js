const mongoose = require('mongoose')
const userInfo = require('../models/UserSchema')


const loginUser = (req,res)=>{
  let{username,password} = req.body
 

  if(username && !password){
    res.send('please fill out your password')
  }
  else if(!username && password){
    res.send('please fill out your username')
  }
   else if(!username && !password){
    res.send("fill out your details first")
   }

   else{
    try{
      const user = userInfo.findOne({username})
      if(!user){
        res.send('user not found')
      }
      else{
        //checking up the password
        if(password==process.env.PASSWORD){
          res.json({
            message:`welcome back ${process.env.USERNAME}`,
            status:true,
          })
        }
        else{
          res.json({
            message:"something went wrong",
            status:false,
          })
        }

        
      }
       
    }catch(error){
        res.send(error.message);
        console.log("hey it is failing")
    }
   }
}


const registerUser = function(req,res){
  if(!process.env.PASSWORD || !process.env.USERNAME){
    console.log("fill out your env file please");
  }
  

  else{
    try{
      const user = userInfo.findOne({username:process.env.USERNAME})
      if(!user){
         user = userInfo.create({
          username:process.env.USERNAME,
          password:process.env.PASSWORD,
         })
         res.json("user is successfully created")
         console.log("user created")      }
      else{
        res.json("user already exists");
      }
    }catch(err){
      console.log(err,message);
    }
  }
}

module.exports =  {loginUser,registerUser};





