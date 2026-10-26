const express = require('express');
const router = express.Router();

// ✅ Hardcoded Admin credentials (Admin login sirf yahan se hoga)
const ADMIN_USERNAME = 'nileshmistry3011@gmail.com';
const ADMIN_PASSWORD = 'Nilesh@3011';

// ✅ In-memory users store (jo Signup se register karte hain)
// Production mein MongoDB User model use karo
let users = [];

// POST /auth/login
router.post('/login', (req, res) => {
  const { username, password, role } = req.body;

  if (!username || !password || !role) {
    return res.status(400).json({ error: 'Username, password, and role are required' });
  }

  // Admin login - sirf hardcoded credentials se
  if (role === 'Admin') {
    if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
      return res.json({ success: true, user: { username, role: 'Admin' } });
    } else {
      return res.status(401).json({ error: 'Invalid Admin credentials' });
    }
  }

  // Student / Faculty login - localStorage users se (Frontend handle karta hai)
  // Yahan backend pe bhi validate kar sakte ho agar DB use karo
  return res.status(400).json({ error: 'Use frontend auth for Student/Faculty' });
});

// POST /auth/signup - Sirf Student aur Faculty signup kar sakte hain
router.post('/signup', (req, res) => {
  const { fullName, email, username, password, role } = req.body;

  if (!fullName || !email || !username || !password || !role) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  if (role === 'Admin') {
    return res.status(403).json({ error: 'Admin signup is not allowed' });
  }

  if (users.find(u => u.username === username)) {
    return res.status(409).json({ error: 'Username already exists' });
  }

  if (users.find(u => u.email === email)) {
    return res.status(409).json({ error: 'Email already registered' });
  }

  const newUser = { fullName, email, username, password, role };
  users.push(newUser);

  return res.json({ success: true, message: 'Signup successful' });
});

module.exports = router;

