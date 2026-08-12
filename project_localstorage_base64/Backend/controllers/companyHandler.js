const company = require("../models/company");

const getData = async (req, res) => {
    const body = req.body;
    console.log("con body : ",body);

    try {
        const n=await company.countDocuments();
        if(n==0)
        {
            const target = await company.create({
                name: body.name,
                founded: body.founded,
                description: body.description,
                mission: body.mission,
                vision: body.vision,
                address: body.address,
                phone: body.phone,
                email: body.email,
                totalProjects: body.totalProjects,
                yearsExperience: body.yearsExperience,
                teamMembers: body.teamMembers,
                clientSatisfaction: body.clientSatisfaction,
                website:"www.BuildMaster.com"
        });
        res.json({message:"Data created successfully"});

        }else{
            const target=await company.findByIdAndUpdate(body._id,{
                name: body.name,
                founded: body.founded,
                description: body.description,
                mission: body.mission,
                vision: body.vision,
                address: body.address,
                phone: body.phone,
                email: body.email,
                totalProjects: body.totalProjects,
                yearsExperience: body.yearsExperience,
                teamMembers: body.teamMembers,
                clientSatisfaction: body.clientSatisfaction,
                website:"www.BuildMaster.com"
            },{new:true});
            res.json({message:"Data updated successfully"});
        }
        
        
    } catch (err) {
        console.log("error of message : ", err);
        res.json({error:"Unable to update data ! Try again later"});
    }
}
const updateData=async (req,res)=>{
    const body=req.body;
    console.log("update project : ",body);
    try{
        const target=await company.findByIdAndUpdate(
            body.id,
            {
                Name: body.name,
                Year: body.founded,
                Description: body.description,
                Mission: body.mission,
                Vission: body.vision,
                Address: body.address,
                Phone: body.Phone,
                Email: body.email,
                Total_Projects: body.totalProjects,
                Years_Experience: body.yearsExperience,
                Team_Members: body.Team_Members,
                Client_Satisfaction: body.clientSatisfaction
            },
            {new:true}
        );
        res.send("Project data updated successfully");

    }catch(err)
    {
        res.send("Unable to update project Data!");
    }
}  

const sendData = async (req, res) => {
    try{
        const data = await company.findOne({});
       res.json(data);
    }catch(err)
    {
        res.json({error:err});
    }
}





module.exports = {
    getData,
    sendData,
    updateData
}