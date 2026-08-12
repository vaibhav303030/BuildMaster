const contact = require("../models/contact");

const getData = async (req, res) => {
    const body = req.body;
    console.log("con body : ",body);
    try {
        const target = await contact.create({
            Name: body.Name,
            Phone: body.Phone,
            Email: body.Email,
            Subject: body.Subject,
            Message: body.Message,
            Date: body.Date,
            Status:body.Status
        })

        res.send("Message sent successfully");
    } catch (err) {
        console.log("error of message : ", err);
        res.send("Unable to send message ! Try again later");
    }
}

const sendData = async (req, res) => {
    const data = await contact.find({});
    res.json(data);
}


const reply = (req, res) => {
    const body=req.body;
    const recipient = body.email;
    // const subject = `reply for query :${body.subject}`;
    console.log("email : ",body.email);
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${recipient}&su=${encodeURIComponent("Response from Aone construction company")}&body=${encodeURIComponent("This is a test message.")}`;
    res.json({ link: gmailLink });
    // res.redirect(gmailLink);
}


const update = async (req, res) => {
    const body=req.body;
    try{
        const target = await contact.findByIdAndUpdate(body.id,{Status:body.status},{new:true});
        
        res.json({message:"status updated successfully"});

    }catch(err)
    {
        console.log("update error : ",err);
        res.json({error:err});
    }
    
}


module.exports = {
    getData,
    sendData,
    reply,
    update
}