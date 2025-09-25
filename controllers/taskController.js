 const Task = require("../models/Task")

 const createTask = async (req,res)=>{
    try{
        const task = new Task(req.body)
        await task.save()
        res.status(201).json(task)
    } catch (error) {
        res.status(400).json({message: error.message})
    }
 }

 const getTasks = async (req,res) => {
    const tasks = await Task.find();
     if (!tasks) {
         return res.status(404).json({ message: "Task not found" });
     }
    res.status(200).json(tasks);
 }
 const getTask = async (req, res) => {
     try {
         const task = await Task.findById(req.params.id);
         if (!task) {
             return res.status(404).json({ message: "Task not found" });
         }
         res.json(task);  // task.toJSON() will automatically have "id" instead of "_id"
     } catch (err) {
         res.status(400).json({ error: err.message });
     }
 };


 const updateTask = async  (req,res) => {
     try {
         const task = await Task.findByIdAndUpdate(req.params.id, req.body, { new: true });
         res.json(task);
     } catch (err) {
         res.status(400).json({ error: err.message });
     }
 }

 const deleteTask = async (req, res) => {
     try {
         await Task.findByIdAndDelete(req.params.id);
         res.json({ message: "Task deleted" });
     } catch (err) {
         res.status(400).json({ error: err.message });
     }
 };


 module.exports = { createTask, getTasks, getTask, updateTask, deleteTask };
