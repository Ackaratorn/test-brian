const express = require("express")
const path = require("path")
const router = express.Router()
const Product = require("../Product")



router.get('/login',(req,res)=>{
    res.render("login")
})
router.post('/login',async(req,res)=>{
    try{
        const newProduct = new Product({
            name:req.body.username,
            password:req.body.password,
            address:req.body.address
        })
        await newProduct.save()
        console.log("Save",newProduct)
        res.render("login")
    }catch(err){
        console.error(err)
        res.status(500).send("server erroe")
    }
})

module.exports = router