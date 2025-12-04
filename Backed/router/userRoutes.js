const express = require("express");
const mongoose = require("mongoose");
const User = require('../models/userModel')
const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, age } = req.body;
  try {
    const userAdded = await User.create({name,email, age});
    return res.status(201).json(userAdded);
  } catch (error) {
    console.log(error);
     return res.status(400).json({error:error.message})
  }
});

router.get("/", async(req, res) => {

 try {
 const showAll = await User.find()
 return res.status(201).json(showAll);
 } catch (error) {
    console.log(error);
    return res.status(500).json({error:error.message})  
 }

});


//get single user
router.get("/:id", async(req, res) => {
 const {id} = req.params;
 try {
 const singleUser = await User.findById({_id:id})
 return res.status(201).json(singleUser);
 } catch (error) {
    console.log(error);
    return res.status(500).json({error:error.message})  
 }

});

//delete user:
router.delete("/:id", async(req, res) => {
 const {id} = req.params;
 try {
 const deleteUser = await User.findByIdAndDelete({_id:id})
 return res.status(201).json(deleteUser);
 } catch (error) {
    console.log(error);
    return res.status(500).json({error:error.message})  
 }

});
router.patch("/:id", async(req, res) => {
 const {id} = req.params;
 const {name,email,age} = req.body;
 try {
 const updateUser = await User.findByIdAndUpdate(id, req.body,{
    new:true,
 })
 return res.status(201).json(updateUser);
 } catch (error) {
    console.log(error);
    return res.status(500).json({error:error.message})  
 }

});

module.exports = router;
