const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const flatController = require('../controllers/flatController');
const Flat = require('../models/Flat');

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    // Ensure this 'uploads' directory exists in your root server directory!
    cb(null, 'uploads');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage: storage });

// All routes for /api/flats
router.post(
  "/",
  upload.fields([
    { name: "image", maxCount: 1 },
    { name: "imageGallery", maxCount: 10 },
  ]),
  async (req, res) => {
    console.log("data milala");
    try{
      const flat = await Flat.create({
      title: req.body.title,
      category: req.body.category,
      price: req.body.price,
      location: req.body.location,
      bedrooms: req.body.bedrooms,
      bathrooms: req.body.bathrooms,
      area: req.body.area,
      description: req.body.description,
      features: req.body.features.split(",").map((f) => f.trim()),
      image: req.files["image"] ? req.files["image"][0].filename : null,
      imageGallery: req.files["imageGallery"]
        ? req.files["imageGallery"].map((file) => file.filename)
        : [],
    });

    // Save flat to DB
    res.send("flat added successfully");
    }catch(err)
    {
      console.log("flat error :",err);
      res.send("flat error");
    }
  }
);

// GET all flats
router.get('/', flatController.getFlats);

// GET a single flat
router.get('/:id', flatController.getFlat);

// // POST (Create) a new flat
// router.post(
//   '/',
//   upload.fields([
//     { name: 'image', maxCount: 1 },
//     { name: 'imageGallery', maxCount: 10 },
//   ]),
//   flatController.createFlat
// );

// PUT (Update) an existing flat
router.put(
  '/:id',
  upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'imageGallery', maxCount: 10 },
  ]),
  flatController.updateFlat
);

// DELETE a flat
router.delete('/:id', flatController.deleteFlat);

module.exports = router;