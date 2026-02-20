require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const cookieParser = require('cookie-parser');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = process.env.JWT_SECRET || 'fallback-secret';

// IMPORTANT: Increase payload size limit for base64 images (4 pictures now)
app.use(cors({ 
  origin: process.env.FRONTEND_URL || 'http://localhost:3000', 
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  exposedHeaders: ['set-cookie']
}));

app.use(express.json({ limit: '50mb' })); // Increased limit for 4 images
app.use(express.urlencoded({ limit: '50mb', extended: true }));
app.use(cookieParser());

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

// ========== AUTHENTICATION MIDDLEWARE ==========
const authenticateToken = (req, res, next) => {
  const token = req.cookies.token;
  if (!token) return res.status(401).json({ message: 'No token provided' });
  
  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(401).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

// ========== ADMIN MIDDLEWARE ==========
const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// ========== HELPER: GET AVAILABLE COLUMNS ==========
let columnCache = null;
async function getAvailableColumns() {
  if (columnCache) return columnCache;
  
  try {
    const [columns] = await pool.execute('DESCRIBE users');
    const columnNames = columns.map(col => col.Field);
    
    columnCache = {
      all: columnNames,
      has: (field) => columnNames.includes(field)
    };
    
    console.log('📋 Available columns:', columnNames);
    return columnCache;
  } catch (err) {
    console.error('Error checking columns:', err);
    return { all: ['id', 'email', 'password'], has: () => false };
  }
}

// ========== ROUTES ==========

// 1. COMPLETE REGISTRATION WITH 4 PROFILE PICTURES AND AADHAR CARD
app.post('/api/register', async (req, res) => {
  const data = req.body;
  console.log('📝 Registration data received');
  
  // Log all 4 pictures
  for (let i = 1; i <= 4; i++) {
    const picKey = `profilePicture${i}`;
    if (data[picKey]) {
      const imageSize = data[picKey].length;
      console.log(`Picture ${i} - Size: ${Math.round(imageSize / 1024)} KB`);
      
      // Validate base64 format
      if (!data[picKey].startsWith('data:image/')) {
        console.error(`❌ Invalid base64 format for picture ${i}!`);
        return res.status(400).json({ message: `Invalid image format for picture ${i}` });
      }
    }
  }
  
  // Validate Aadhar Card
  if (!data.aadharCard || !/^\d{12}$/.test(data.aadharCard)) {
    return res.status(400).json({ message: 'Invalid Aadhar Card number. Must be 12 digits.' });
  }
  
  try {
    // Check if user exists
    const [existing] = await pool.execute('SELECT * FROM users WHERE email = ?', [data.email]);
    if (existing.length > 0) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    // Check if Aadhar Card already exists
    const [existingAadhar] = await pool.execute('SELECT * FROM users WHERE aadharCard = ?', [data.aadharCard]);
    if (existingAadhar.length > 0) {
      return res.status(400).json({ message: 'Aadhar Card already registered' });
    }

    // Hash password
    const hashed = await bcrypt.hash(data.password, 12);
    
    // Get available columns
    const cols = await getAvailableColumns();
    
    // ✅ FIXED: Complete field mapping including address, fatherName, motherName
    const fieldMapping = {
      email: data.email,
      password: hashed,
      gender: data.gender,
      firstName: data.firstName || 'User',
      lastName: data.lastName || '',
      
      // IMPORTANT: Set role as 'user' by default for new registrations
      role: 'user',
      
      // Profile Pictures (4 Base64 encoded images)
      profilePicture1: data.profilePicture1 || null,
      profilePicture2: data.profilePicture2 || null,
      profilePicture3: data.profilePicture3 || null,
      profilePicture4: data.profilePicture4 || null,
      
      // Aadhar Card (MANDATORY)
      aadharCard: data.aadharCard || null,
      
      // Basic Details
      dateOfBirth: data.dateOfBirth || null,
      age: data.age ? parseInt(data.age) : null,
      height: data.height || null,
      weight: data.weight || null,
      maritalStatus: data.maritalStatus || null,
      religion: data.religion || null,
      caste: data.caste || null,
      motherTongue: data.motherTongue || null,
      
      // Location — ✅ ADDED: address field
      country: data.country || null,
      state: data.state || null,
      city: data.city || null,
      address: data.address || null,
      residencyStatus: data.residencyStatus || null,
      
      // Education & Career — ✅ FIXED: occupation (was missing), educationDetails, employedIn, annualIncome
      education: data.education || null,
      educationDetails: data.educationDetails || null,
      occupation: data.occupation || null,
      employedIn: data.employedIn || null,
      annualIncome: data.annualIncome || null,
      
      // Family — ✅ ADDED: fatherName, motherName
      fatherName: data.fatherName || null,
      fatherOccupation: data.fatherOccupation || null,
      motherName: data.motherName || null,
      motherOccupation: data.motherOccupation || null,
      siblings: data.siblings || null,
      familyType: data.familyType || null,
      familyValues: data.familyValues || null,
      
      // Lifestyle
      diet: data.diet || null,
      smoking: data.smoking || null,
      drinking: data.drinking || null,
      
      // Additional — ✅ FIXED: aboutMe (FamilyLifestyle was sending 'about' before)
      aboutMe: data.aboutMe || null,
      phoneNumber: data.phoneNumber || null,
      
      // System
      approved: 0
    };
    
    // Filter to only include columns that exist in the database
    const fields = [];
    const values = [];
    const placeholders = [];
    
    for (const [field, value] of Object.entries(fieldMapping)) {
      if (cols.has(field)) {
        fields.push(field);
        values.push(value);
        placeholders.push('?');
      }
    }
    
    const query = `INSERT INTO users (${fields.join(', ')}) VALUES (${placeholders.join(', ')})`;
    console.log('📝 Inserting fields:', fields);
    
    await pool.execute(query, values);
    
    // Count how many pictures were uploaded
    const pictureCount = [1, 2, 3, 4].filter(i => data[`profilePicture${i}`]).length;
    
    res.status(201).json({ 
      message: 'Registration successful! Your profile is pending admin approval.',
      fieldsStored: fields.length,
      picturesUploaded: pictureCount,
      aadharVerified: true
    });
    
  } catch (err) {
    console.error('❌ Registration error:', err);
    res.status(500).json({ 
      message: 'Registration failed', 
      error: err.message 
    });
  }
});

// 2. LOGIN - UPDATED TO INCLUDE ROLE FROM DATABASE
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;
  
  try {
    const [users] = await pool.execute('SELECT * FROM users WHERE email = ?', [email]);
    const user = users[0];
    
    if (!user) {
      return res.status(401).json({ message: 'User not found. Please register first.' });
    }
    
    const isValidPassword = await bcrypt.compare(password, user.password);

    if (!isValidPassword) {
      return res.status(401).json({ message: 'Wrong password' });
    }

    // UPDATED: Get role from database
    const userRole = user.role || 'user';
    
    const token = jwt.sign({ 
      id: user.id, 
      email: user.email, 
      role: userRole 
    }, JWT_SECRET, { expiresIn: '7d' });
    
    res.cookie('token', token, { 
      httpOnly: true, 
      secure: false,
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60 * 1000,
      path: '/'
    });
    
    console.log('✅ Login successful:', { email, role: userRole });
    
    res.json({ 
      message: 'Login successful',
      user: { id: user.id, email: user.email, role: userRole },
      redirect: userRole === 'admin' ? '/admindashboard' : '/userdashboard'
    });
    
  } catch (err) {
    console.error('Login error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// 3. LOGOUT
app.post('/api/logout', (req, res) => {
  res.clearCookie('token');
  res.json({ message: 'Logged out successfully' });
});

// 4. ADMIN ROUTES
app.get('/api/admin/users', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT * FROM users ORDER BY created_at DESC'
    );
    res.json(users);
  } catch (err) {
    console.error('Admin users error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

app.put('/api/admin/users/:id/approve', authenticateToken, requireAdmin, async (req, res) => {
  try {
    const { approved } = req.body;
    await pool.execute('UPDATE users SET approved = ? WHERE id = ?', [approved ? 1 : 0, req.params.id]);
    res.json({ message: 'Approval status updated' });
  } catch (err) {
    console.error('Approve error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ========== PUBLIC PROFILES ENDPOINTS ==========

// GET ALL PROFILES (with all 4 profile pictures)
app.get('/api/profiles', async (req, res) => {
  try {
    console.log('🔍 Fetching all profiles');
    
    const cols = await getAvailableColumns();
    
    const selectFields = ['id', 'email', 'gender', 'firstName', 'lastName'];
    const optionalFields = [
      'profilePicture1', 'profilePicture2', 'profilePicture3', 'profilePicture4',
      'religion', 'caste', 'age', 'height', 'city', 'state', 'education', 'occupation',
      'approved'
    ];
    
    optionalFields.forEach(field => {
      if (cols.has(field)) selectFields.push(field);
    });
    
    let query = `SELECT ${selectFields.join(', ')} FROM users WHERE 1=1`;
    
    if (cols.has('role')) {
      query += ' AND role != "admin"';
    }
    
    const [users] = await pool.execute(query);
    
    console.log(`✅ Sending ${users.length} profiles`);
    res.json(users);
    
  } catch (err) {
    console.error('💥 Profiles error:', err);
    res.status(500).json({ 
      error: 'Server error', 
      message: err.message 
    });
  }
});

// Get current user profile
app.get('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    
    const [users] = await pool.execute(
      'SELECT * FROM users WHERE id = ?',
      [userId]
    );
    
    if (users.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    
    const user = { ...users[0] };
    delete user.password;
    
    res.json(user);
  } catch (err) {
    console.error('Get user profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update profile endpoint
app.put('/api/user/profile', authenticateToken, async (req, res) => {
  try {
    const userId = req.user.id;
    const data = req.body;
    
    const cols = await getAvailableColumns();
    
    const updates = [];
    const values = [];
    
    // ✅ FIXED: allowedFields now includes address, fatherName, motherName
    const allowedFields = [
      'firstName', 'lastName', 'dateOfBirth', 'age', 'height', 'weight',
      'maritalStatus', 'religion', 'caste', 'motherTongue', 'country',
      'state', 'city', 'address', 'residencyStatus',
      'education', 'educationDetails', 'occupation', 'employedIn', 'annualIncome',
      'fatherName', 'fatherOccupation', 'motherName', 'motherOccupation',
      'siblings', 'familyType', 'familyValues',
      'diet', 'smoking', 'drinking', 'aboutMe', 'phoneNumber', 
      'profilePicture1', 'profilePicture2', 'profilePicture3', 'profilePicture4',
      'aadharCard'
    ];
    
    allowedFields.forEach(field => {
      if (data[field] !== undefined && cols.has(field)) {
        updates.push(`${field} = ?`);
        values.push(data[field]);
      }
    });
    
    if (updates.length === 0) {
      return res.status(400).json({ message: 'No valid fields to update' });
    }
    
    values.push(userId);
    const query = `UPDATE users SET ${updates.join(', ')} WHERE id = ?`;
    
    await pool.execute(query, values);
    
    res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    console.error('Update profile error:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET SINGLE PROFILE BY ID
app.get('/api/profiles/:id', async (req, res) => {
  try {
    const id = req.params.id;
    
    if (!id || isNaN(id)) {
      return res.status(404).json({ message: 'Invalid profile ID' });
    }

    console.log('🔍 Fetching complete profile for ID:', id);
    
    let query = `SELECT * FROM users WHERE id = ?`;
    const params = [parseInt(id)];
    
    const cols = await getAvailableColumns();
    if (cols.has('approved')) {
      query += ' AND approved = 1';
    }
    
    const [users] = await pool.execute(query, params);
    
    if (users.length === 0) {
      return res.status(404).json({ message: 'Profile not found' });
    }
    
    const profile = { ...users[0] };
    delete profile.password;
    delete profile.email;
    
    // Mask Aadhar Card (show only last 4 digits)
    if (profile.aadharCard) {
      profile.aadharCardMasked = 'XXXX-XXXX-' + profile.aadharCard.slice(-4);
      delete profile.aadharCard;
    }
    
    console.log('✅ Complete profile found:', profile.firstName);
    const pictureCount = [1, 2, 3, 4].filter(i => profile[`profilePicture${i}`]).length;
    console.log(`Has ${pictureCount} profile pictures`);
    
    res.json(profile);
    
  } catch (err) {
    console.error('💥 Profile error:', err);
    res.status(500).json({ error: 'Server error', message: err.message });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 Backend running on ${process.env.BACKEND_URL || `http://localhost:${PORT}`}`);
  console.log(`📊 Database: ${process.env.DB_NAME}`);
  console.log(`🖼️  Profile pictures: 4 pictures support enabled (Base64)`);
  console.log(`🆔 Aadhar Card: Mandatory validation enabled`);
});