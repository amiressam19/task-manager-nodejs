const Task = require("../models/Task");
const asyncWrapper = require("../middlewares/async");

const getAllTasks = async(req,res) => {
   try {
     const tasks = await Task.find({});
   return res.status(200).json({tasks});
   } catch (error) {
    return  res.status(500).json({msg:error});
   }
}

const getTask = async(req,res) => {
 try {
     const {id:taskID} = req.params;
     const task = await Task.findById(taskID);  
     if(!task){
       return res.status(404).json({msg:`not found task with id = ${taskID}`});
     }
     return res.status(200).json({task});
 } catch (error) {
   return res.status(404).json({msg:error}); 
 }
}

const createTask = async(req,res) => {
    try {
        const task = await Task.create(req.body);
        return res.status(201).json({task});
    } catch (error) {
      return res.status(500).json({msg:error});  
    }
}

const updateTask = async(req,res) => {
 try {
      const {id:taskID} = req.params;
      const task = await Task.findByIdAndUpdate(taskID,req.body,{
       new:true,runValidators:true
      })
        if(!task){
          return res.status(404).json({msg:`not found task with id = ${taskID}`});
        }
        res.status(200).json({task});
 } catch (error) {
    return res.status(500).json({msg:error});  
 }
}

const deleteTask = async(req,res) => {
 try {
     const {id:taskID} = req.params;
     const task = await Task.findByIdAndDelete(taskID);
     if(!task){
       return res.status(404).json({msg:`not found task with id = ${taskID}`});
     } 
     res.status(200).json({task});
 } catch (error) {
     return res.status(500).json({msg:error}); 
 }
}








module.exports = {
    getAllTasks,
    getTask,
    createTask,
    updateTask,
    deleteTask
}
