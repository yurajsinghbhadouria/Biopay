require('dotenv').config();
const express = require('express');
const router = express.Router();
const user = require('./models/user');
const measurement = require('./models/measurement');
const authMiddleware = require('./middleware/auth');
const errorHandlingMiddleware = require('./middleware/errorHandler');
const { ValidationError } = require('joi');
const rateLimit = require('express-rate-limit');

const server = express();

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  useCreateIndex: true
})
.then(() => console.log('Connected to MongoDB'))
.catch(err => console.error('MongoDB connection error:', err));

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, 
  max: 5
});

server.use(limiter);
server.use(authMiddleware.checkAuth);

require('./routes/index')(router);
server.use(errorHandlingMiddleware.handleErrors);

module.exports = server;
