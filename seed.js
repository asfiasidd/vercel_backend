

const mongoose = require('mongoose');
require('dotenv').config();
const Hijab = require('./models/Hijab'); // apne Hijab model ka path sahi do

const hijabs = [

  {
    name: "Casual Cotton Hijab",
    description: "Lightweight cotton hijab for everyday comfort.",
    imageUrl: "https://i.pinimg.com/originals/aa/7f/7f/aa7f7f9e75c2ddac5482833694adfb3e.jpg",
    price: 1200
  },
  {
    name: "Floral Print Hijab",
    description: "Stylish floral print hijab, ideal for spring and summer.",
    imageUrl: "https://i.pinimg.com/736x/6e/ff/9d/6eff9dbe6b25e1c7c449def3b95d6175.jpg",
    price: 1300
  },
  {
    name: "Luxury Silk Hijab",
    description: "Premium silk hijab for special occasions.",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJX_jZulf_l7wC_RhQ7MUd-LfPZpbx48XZyg&s",
    price: 2500
  }
];

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected...");
    return Hijab.insertMany(hijabs);
  })
  .then(() => {
    console.log("✅ Hijabs inserted!");
    mongoose.disconnect();
  })
  .catch(err => {
    console.error(err);
    mongoose.disconnect();
  });
