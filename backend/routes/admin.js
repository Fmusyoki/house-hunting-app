const express    = require('express');
const router     = express.Router();
const multer     = require('multer');
const jwt        = require('jsonwebtoken');
const { cloudinary } = require('../config/cloudinary');
const Listing    = require('../models/Listing');
const Admin      = require('../models/Admin');
const auth       = require('../middleware/auth');

// Use memory storage — we'll upload to Cloudinary manually
const upload = multer({ storage: multer.memoryStorage() });

// Helper — uploads buffer directly to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'kwangu-listings', transformation: [{ width: 800, crop: 'scale' }] },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    stream.end(buffer);
  });
};

// ── AUTH ──────────────────────────────────────────────
router.post('/register', async (req, res) => {
  try {
    const { username, password } = req.body;
    const exists = await Admin.findOne({ username });
    if (exists) return res.status(400).json({ message: 'Admin already exists' });
    await Admin.create({ username, password });
    res.status(201).json({ message: 'Admin created' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    if (!admin || !(await admin.matchPassword(password)))
      return res.status(401).json({ message: 'Invalid credentials' });
    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '7d' });
    res.json({ token });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ── LISTINGS CRUD ─────────────────────────────────────
router.post('/listings', auth, upload.single('image'), async (req, res) => {
  try {
    const data = { ...req.body };

    if (req.file) {
      const result   = await uploadToCloudinary(req.file.buffer);
      data.image     = result.secure_url;   // ✅ Cloudinary HTTPS URL
      data.imageId   = result.public_id;    // ✅ for deletion later
      console.log('Uploaded to Cloudinary:', result.secure_url);
    }

    const listing = await Listing.create(data);
    res.status(201).json(listing);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.put('/listings/:id', auth, upload.single('image'), async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Not found' });

    const data = { ...req.body };

    if (req.file) {
      if (listing.imageId) await cloudinary.uploader.destroy(listing.imageId);
      const result = await uploadToCloudinary(req.file.buffer);
      data.image   = result.secure_url;
      data.imageId = result.public_id;
    }

    const updated = await Listing.findByIdAndUpdate(req.params.id, data, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

router.delete('/listings/:id', auth, async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) return res.status(404).json({ message: 'Not found' });
    if (listing.imageId) await cloudinary.uploader.destroy(listing.imageId);
    await listing.deleteOne();
    res.json({ message: 'Listing deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;