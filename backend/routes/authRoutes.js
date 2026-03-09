const mongoose = require('mongoose');
const bcrypt =require('bcrypt')
const express = require('express')
const {loginUser,registerUser} = require('../controllers/auth')
const router = express.Router()


router.post('/login',loginUser)
router.get('/register',registerUser)


module.exports = router







