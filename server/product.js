const mongoose = require('mongoose');
const product_struc=new mongoose.Schema({
    id:String,
        img:String,
        content:String,
        price:String,
        quantity:String
})
const product_model=mongoose.model("product",product_struc,"product");
module.exports=product_model;
