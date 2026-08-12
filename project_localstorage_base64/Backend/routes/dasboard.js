const company=require("../models/company");
const pcontact=require("../models/contact");
const fe=require("../models/flatEnquiry");
const fm=require("../models/flatManagement");
const project=require("../models/project");
const express=require("express");
const router=express.Router();

router.get("/data",async(req,res)=>{
    let p=await product.countDocuments();
    let c=await user.countDocuments();
    let m=await con.countDocuments();

    let obj={
        totalP:p,
        totalC:c,
        totalM:m
    }
    res.json(obj);
});


module.exports=router;

