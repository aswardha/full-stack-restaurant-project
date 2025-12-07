require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');
const uniqid = require('uniqid');
const mongoose = require('mongoose');
const nodemailer = require('nodemailer');

const app = express();
const PORT = process.env.PORT || 5004;
const MONGO = process.env.MONGODB_URI || 'mongodb://mongo:27017/restaurant';
const CLIENT_URL = process.env.CLIENT_URL || '';

app.use(cors({ origin: CLIENT_URL || true }));
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../frontend/dist')));

// Mongoose models
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=> console.log('Connected to MongoDB'))
  .catch(err=> console.error('MongoDB connection error', err));

const Schema = mongoose.Schema;
const MenuItem = mongoose.model('MenuItem', new Schema({
  name: String, price: String, description: String, image: String, tags: [String]
}));
const GalleryItem = mongoose.model('GalleryItem', new Schema({
  title: String, image: String, caption: String
}));
const Contact = mongoose.model('Contact', new Schema({
  name: String, email: String, message: String, createdAt: { type: Date, default: Date.now }
}));

// Seed sample menu & gallery if empty
async function seedData(){
  const menuCount = await MenuItem.countDocuments();
  if(menuCount===0){
    await MenuItem.create([
      { name: 'Margherita Pizza', price: '₹399', description: 'Tomato, mozzarella, basil', image: '/images/pizza.jpg', tags: ['veg'] },
      { name: 'Paneer Tikka', price: '₹329', description: 'Chargrilled paneer with spices', image: '/images/paneer.jpg', tags: ['veg','spicy'] },
      { name: 'Classic Burger', price: '₹349', description: 'Juicy patty, lettuce, tomato', image: '/images/burger.jpg', tags: ['non-veg'] }
    ]);
    console.log('Seeded menu items');
  }
  const galCount = await GalleryItem.countDocuments();
  if(galCount===0){
    await GalleryItem.create([
      { title: 'Cozy Interior', image: '/images/interior.jpg', caption: 'Our warm dining area' },
      { title: 'Chef Special', image: '/images/chef.jpg', caption: 'Freshly prepared' }
    ]);
    console.log('Seeded gallery items');
  }
}
seedData().catch(()=>{});

// Menu routes
app.get('/api/menu', async (req, res) => {
  const items = await MenuItem.find().lean();
  res.json(items);
});
app.get('/api/menu/:id', async (req, res) => {
  const item = await MenuItem.findById(req.params.id).lean();
  if(!item) return res.status(404).json({ error: 'Not found' });
  res.json(item);
});

// Gallery
app.get('/api/gallery', async (req, res) => {
  const items = await GalleryItem.find().lean();
  res.json(items);
});

// Contact: save to DB and send email (if SMTP configured)
app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body;
  if(!name || !email || !message) return res.status(400).json({ error: 'Missing fields' });
  try {
    const c = await Contact.create({ name, email, message });
    // send email if SMTP configured
    if(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS){
      let transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: process.env.SMTP_PORT ? Number(process.env.SMTP_PORT) : 587,
        secure: false,
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
      });
      await transporter.sendMail({
        from: process.env.SMTP_FROM || process.env.SMTP_USER,
        to: process.env.CONTACT_TO || process.env.SMTP_USER,
        subject: `New contact from ${name}`,
        text: `${name} <${email}>\n\n${message}`
      });
    }
    res.status(201).json({ success:true });
  } catch (err){
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// Serve SPA
app.get('*', (req, res) => {
  const index = path.join(__dirname, '..', 'frontend', 'dist', 'index.html');
  if(require('fs').existsSync(index)) return res.sendFile(index);
  res.status(404).send('Not found');
});

app.listen(PORT, ()=> console.log('Server running on', PORT));
