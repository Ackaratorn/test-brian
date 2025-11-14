const express =require("express")
const app = express()
const router = require("./router/myrout.js")
const path = require("path")
const Product =require("./Product.js")

app.set("views",(path.join(__dirname,"views")))
app.set("view engine","ejs")

app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname,"static")))


app.use(router)


app.listen(3000,()=>{
    console.log("start server in port 3000")
})