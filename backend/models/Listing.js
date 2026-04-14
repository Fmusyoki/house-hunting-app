const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title:      { type: String, required: true },
  location:   { type: String, required: true },
  price:      { type: Number, required: true },
  beds:       { type: Number, required: true },
  baths:      { type: Number, required: true },
  sqft:       { type: Number, required: true },
  type:       { type: String, enum: ['Villa','Apartment','House','Studio', 'Airbnb'], required: true },
  tag:        { type: String, default: 'New' },
  tagColor:   { type: String, default: 'bg-emerald-500 text-white' },
  caretaker:  { type: String, required: true },
  phone:      { type: String, required: true },
  available:  { type: Boolean, default: true },
  rating:     { type: Number, default: 4.5 },
  reviews:    { type: Number, default: 0 },
  image:      { type: String, default: ''},          // Cloudinary URL
  imageId:    { type: String, default: ''},          // Cloudinary public_id (for deletion)
}, { timestamps: true });

module.exports = mongoose.model('Listing', listingSchema);