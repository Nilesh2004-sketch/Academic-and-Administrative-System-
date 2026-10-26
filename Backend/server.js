const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Serve uploaded images
app.use('/uploads', express.static('uploads'));

// ✅ Routes
const studentRoutes = require('./routes/studentRoutes');
const attendanceRoutes = require('./routes/attendanceRoute');
const authRoutes = require('./routes/authRoute');

app.use('/students', studentRoutes);
app.use('/attendance', attendanceRoutes);
app.use('/auth', authRoutes);

mongoose.connect(process.env.MONGO_URI).then(() => console.log('MongoDB Connected')).catch(err => console.error(err));

app.listen(5000, () => console.log('Server running on port 5000'));
