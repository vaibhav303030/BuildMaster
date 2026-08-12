const express=require('express');
const handler=require("../controllers/projectHandler");
const multer = require("multer");
const path=require("path");
const router=express.Router();

// Storage config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/"); // folder where images will be saved
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname)); // unique filename
  }
});

const upload = multer({ storage: storage });

router.post("/getData",upload.single("Image"),handler.getData);

router.get("/sendData",handler.sendData);

router.post("/updateData",upload.single("Image"),handler.updateData);

router.post("/deleteData",handler.deleteData)
module.exports=router;
