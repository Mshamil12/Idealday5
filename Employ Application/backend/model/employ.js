const mongoose = require('mongoose')

var schema=mongoose.Schema({
    Name:String,
    Age:Number,
    Dept:String,
    Salary:Number,
})

var employModel=mongoose.model("EmployAppIdeal",schema)
module.exports=employModel