const flat=require("../models/flatEnquiry");

const getData=async (req,res)=>{
    const body=req.body;
    try{
        const target=await flat.create({
            Name:body.name,
            Email:body.email,
            Phone:body.phone,
            Property:body.property,
            Type:body.type,
            Message:body.message,
            Date:body.date,
            Status:body.status
        })

        res.json({ok:true});
    }catch(err)
    {
        console.log("error of enquiry : ",err);
        // res.send("Unable to sent Enquiry ! Try again later");
        res.json({ok:false});
    }
}

const sendData=async (req,res)=>{
    
    const data=await flat.find({});
    res.json(data);
}


const updateStatus=async (req,res)=>{
    const body=req.body;
    console.log("update project : ",body);
    try{
        const target=await flat.findByIdAndUpdate(
            body.id,
            {Status:body.Status},
            {new:true}
        );
        res.send("Status updated successfully");

    }catch(err)
    {
        res.send("Unable to update status !");
    }
}  









const fgetData=async (req,res)=>{
    const body=req.body;
    try{
        const target=await flat.create({
            Name:body.Name,
            Email:body.Email,
            Phone:body.Phone,
            Property:body.Property,
            Message:body.Message,
            Date:body.Date,
            Status:body.Status
        })

        res.send("Enquiry sent successfully");
    }catch(err)
    {
        console.log("error of enquiry : ",err);
        res.send("Unable to sent Enquiry ! Try again later");
    }
}

const fsendData=async (req,res)=>{
    
    const data=await flat.find({});
    res.json(data);
}


const fupdateStatus=async (req,res)=>{
    const body=req.body;
    console.log("update project : ",body);
    try{
        const target=await flat.findByIdAndUpdate(
            body.id,
            {Status:body.Status},
            {new:true}
        );
        res.send("Status updated successfully");

    }catch(err)
    {
        res.send("Unable to update status !");
    }
}  




module.exports = {
    getData,
    sendData,
    updateStatus
}