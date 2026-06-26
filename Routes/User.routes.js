const express = require('express')
const { User } = require('../Models/models')
const router = express.Router()

router.get('/', async(req,res)=>{
    const dbres=await User.find({})
    if (dbres.length === 0) {
        return res.status(404).json({message: 'No users found'})
    }
    res.status(200).json({message: 'All users', data:dbres})
    
})

router.post('/', async(req,res)=>{
    const data = req.body
    const existing=await User.findOne({email : data.email})
    if (existing) {
        
        return res.status(400).json({message: 'Email Already Exists'})
    }
    const dbres = await new User(data).save()
    res.status(201).json({message: 'User Created', data:dbres})
})

module.exports = router