const express = require('express');
const router = express.Router();
const user = require('../models/user');
const measurement = require('../models/measurement');
const authMiddleware = require('./middleware/auth');
const errorHandlingMiddleware = require('./middleware/errorHandler');
const { ValidationError } = require('joi');
c
router.use(rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 5 
}));

// api routes
router.get('/servstatus', (req, res) => {
  res.status(200).json({ status: 'Backend is active' });
});

router.use(authMiddleware.checkAuth);

router.get('/api/profile', async (req, res) => {
  try {
    const user = await user.findById(req.user._id);
    if (!user) {
      return res.status(400).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    console.error('Error fetching profile:', error);
    next(error);
  }
});

// Biometrics routes
router.post('/api/measurements', async (req, res) => {
  try {
    const { userId: _userId, date, bimetric } = req.body;

    // Check if the user exists
    const existingUser = await user.findById(_userId);
    if (!existingUser) {
      return res.status(400).json({ 
        error: 'Invalid user ID',
        message: 'The user ID provided does not exist.' 
      });
    }

    // Create and save measurement
    const measureData = {
      userId: _userId,
      date,
      bimetric
    };

    const measurement = new measurement(measureData);
    await measurement.save();

    res.status(200).json({ message: 'Biometric data saved successfully' });

  } catch (error) {
    console.error('Error saving biometrics:', error);
    next(error);
  }
});

router.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ 
        error: 'Email and password are required' 
      });
    }

    // fetchinf user
    const user = await user.findOne({ email });

    if (!user) {
      return res.status(400).json({ 
        error: 'Invalid credentials',
        message: 'The email or password is incorrect.' 
      });
    }

    const isPasswordCorrect = await user.comparePassword(password, user.password);

    if (!isPasswordCorrect) {
      return res.status(400).json({ 
        error: 'Invalid credentials',
        message: 'The email or password is incorrect.' 
      });
    }

// token generaated for authentication

    const token = jwt.sign({
      userId: user._id,
      name: user.name,
      email: user.email
    }, process.env.JWT_SECRET, {
      expiresIn: 3600 
    });

    res.json({ 
      success: true,
      token: token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    next(error);
  }
});

router.post('/api/register', async (req, res) => {
  try {
    const { name, email, mobileNumber, password } = req.body;

    const JoiSchema = joi({
      name: joi.string().required(),
      email: joi.string().required().email(),
      mobileNumber: joi.string().required().length(10).pattern(/^\d{10}$/),
      password: joi.string().required().min(6).max(20)
        .message('Password must be at least 6 and at most 20 characters')
    });

    const { error } = JoiSchema.validate({ name, email, mobileNumber, password });
    if (error) {
      return res.status(400).json({
        error: 'Validation failed',
        details: error.details
      });
    }

    const existingUser = await user.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        error: 'User already exists',
        message: 'This email is already registered.' 
      });
    }

    const hashedPassword = await bcryptjs.hash(password, 10);

    const userData = {
      name,
      email,
      mobileNumber,
      password: hashedPassword
    };

    const user = new user(userData);
    await user.save();

    res.status(200).json({ 
      message: 'User registered successfully', 
      data: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error('Registration error:', error);
    next(error);
  }
});

router.use(errorHandlingMiddleware.handleErrors);

module.exports = router;