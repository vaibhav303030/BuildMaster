const express=require("express");
const path=require("path");
const  cors=require("cors");
const multer = require("multer");
const projectRoute=require("./routes/project");
const contactRoute=require("./routes/contact");
const companyRoute=require("./routes/company");
const enquiryRoute=require("./routes/enquiry");
const flatRoutes = require('./routes/flatRoutes');

const app=express();

app.use(cors());
app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/project",projectRoute);
app.use("/api/contact",contactRoute);
app.use("/api/company",companyRoute);
app.use("/api/enquiry",enquiryRoute);
app.use('/api/flats', flatRoutes);


app.listen(5100,()=>{
    console.log("Server started at 5100");
})