const {Schema} = require("mongoose")
const mongoose = require("mongoose")

const urldb = "mongodb://localhost:27017/data"

mongoose.connect(urldb)
.then(()=>{
    console.log("db connect")
})
.catch(err => console.log("err",err))

const productSchema = new Schema({
    name:String,
    password:String,
    Address:String,
}) 

const Product = mongoose.model("Product",productSchema)

module.exports = Product

