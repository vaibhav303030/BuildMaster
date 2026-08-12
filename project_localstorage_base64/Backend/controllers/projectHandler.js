const project=require("../models/project");
const path=require("path")
const fs = require("fs");

const getData=async (req,res)=>{
    const body=req.body;
    try{
        const target=await project.create({
            Title:body.Title,
            Category:body.Category,
            Status:body.Status,
            Year:body.Year,
            Duration:body.Duration,
            Image:`http://localhost:5100/uploads/${req.file.filename}`,
            Description:body.Description
        })

        res.send("Project added successfully");
    }catch(err)
    {
        console.log("error of project : ",err);
        res.send("Unable to add project ! Try again later");
    }
}

const sendData=async (req,res)=>{
    
    const data=await project.find({});
    res.json(data);
}


// const updateData=async (req,res)=>{
//     const body=req.body;
//     console.log("update project : ",body);
//     try{
//         const target=await project.findByIdAndUpdate(
//             body.id,
//             {
//             Title:body.Title,
//             Category:body.Category,
//             Status:body.Status,
//             Year:body.Year,
//             Duration:body.Duration,
//             Image:`http://localhost:5100/uploads/${req.file.filename}`,
//             Description:body.Description},
//             {new:true}
//         );
//         res.send("Project data updated successfully");

//     }catch(err)
//     {
//         res.send("Unable to update project Data!");
//     }
// }  



const updateData = async (req, res) => {
  const body = req.body;
  console.log("update project : ", body);

  try {
    // Find the existing project first
    const existingProject = await project.findById(body.id);
    if (!existingProject) {
      return res.status(404).send("Project not found");
    }

    // Build update fields
    const updateFields = {
      Title: body.Title,
      Category: body.Category,
      Status: body.Status,
      Year: body.Year,
      Duration: body.Duration,
      Description: body.Description,
    };

    if (req.file) {
      // Delete old image if it exists
      if (existingProject.Image) {
        const oldPath = path.join(
          __dirname,
          "..",
          "uploads",
          path.basename(existingProject.Image) // extract filename from URL
        );
        fs.unlink(oldPath, (err) => {
          if (err) console.log("Failed to delete old image:", err);
          else console.log("Old image deleted:", oldPath);
        });
      }

      // Save new file
      updateFields.Image = `http://localhost:5100/uploads/${req.file.filename}`;
    } else if (body.Image) {
      updateFields.Image = body.Image;
    }

    await project.findByIdAndUpdate(body.id, updateFields, { new: true });

    res.send("Project data updated successfully");
  } catch (err) {
    console.log("updateData error:", err);
    res.status(500).send("Unable to update project Data!");
  }
};

const deleteData=async (req,res)=>{
     const body=req.body;
     console.log("body : ",body);
     console.log("body.id : ",body.id);
    try{
        const target=await project.findByIdAndDelete(body.id,{new:true});
        res.send("Project deleted successfully");
    }catch(err)
    {
        res.send("Unable to delete Project ! try again later");
        console.log("project delete  error : ",err);
    }
}



module.exports = {
    getData,
    sendData,
    updateData,
    deleteData
}