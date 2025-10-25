const mongoose = require("mongoose");

const TaskSchema = new mongoose.Schema({
   name:{
    type:String,
    required:true,
    minLength:[3,"must write more than 3 charachters"],
    trim:true
   },
   completed:{
    type:Boolean,
    default:false
   }
})

module.exports = mongoose.model("Task" , TaskSchema);