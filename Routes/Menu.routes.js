const express = require('express')
const { MenuItem } = require('../Models/models')
const router=express.Router()


router.get('/', async(req,res)=>{
    try {
        const dbres=await MenuItem.find({})
        if (!dbres || dbres.length === 0) {
            return res.status(404).json({message : 'No data found'})
        }    

        res.status(200).json({message:'OK', data : dbres})
    } catch (error) {
        return res.status(400).json({message : 'Bad request', error})
    }
})

router.get('/:id', async(req,res)=>{
    const id = req.params.id;
    if (!id) {
        return res.status(400).json({message:'Id not received'})
    }
    const dbres = await MenuItem.findById(id)
    if (!dbres) {
        return res.status(404).json({message: 'Item not found'})
    }
    res.status(200).json({message:"Founded", data:dbres})
})

// ! Admin Only
router.post('/', async(req,res)=>{
    const data = req.body;
    if (!data) {
        return res.status(400).json({message : 'Please Enter the data'})
    }
    
    try {
        const existing = await MenuItem.findOne({name : data.name})
        if (existing) {
            return res.status(409).json({message: "This Menu Item is already exists"})
        }
        
        const dbres = await new MenuItem(data).save()
        res.status(201).json({message : 'Item Added Successfully', data : dbres})
    } catch (error) {
        res.status(400).json({message : 'Something goes wrong', error : error.message})
    }
})

router.put('/:id', async(req,res)=>{
    const id = req.params.id;
    const data = req.body;
    if (!data) {
        return res.status(400).json({message : 'Please Enter the data'})
    }

    try {
        const item = await MenuItem.findById(id)
        if (!item) {
            return res.status(404).json({message:"Item to be updated not found"})
        }

        // sets all the fields
        Object.assign(item, req.body)
        const dbres  = await item.save()
        res.status(200).json({message:'Updated', data:dbres})

    } catch (error) {
        res.status(400).json({message:"Something went wrong while updating menu item", error : error.message})
    }
})


router.delete('/:id', async(req,res)=>{
    const id=req.params.id
    if (!id) {
        return res.status(400).json({message : 'Id not received'})
    }
    try {
        const deletedItem =await MenuItem.findByIdAndDelete(id)
        if (!deletedItem) {
            return res.status(404).json({message : "Item not exists"})
        }
        res.status(200).json({message:"Item Deleted"})
        
    } catch (error) {
        res.status(400).json({ message: "Error deleting item", error: error.message });
    }
    

})

module.exports = router