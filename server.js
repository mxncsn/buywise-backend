const express = require('express');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const cors = require('cors');
const projectsRouter = require('./routes/projects');

dotenv.config();

const app = express();

// CORS CONFIGURATION
app.use(cors({
  origin: '*' // replace '*' with your frontend URL when deployed for security
}));

// Middleware
app.use(express.json()); // required: body parsing middleware

// Basic health route
app.get('/', (req, res) => {
  res.json({ success: true, message: 'Lab 7 Backend is running' });
});

// Routes
app.use('/api/projects', projectsRouter);

// DB connection
const MONGO_URI = process.env.MONGO_URI;
if (!MONGO_URI) {
  console.error('ERROR: MONGO_URI not set. Please create a .env file with MONGO_URI.');
  process.exit(1);
}

mongoose.connect(MONGO_URI, {
  // mongoose settings (modern versions do not require explicit options, but keep safe)
  useNewUrlParser: true,
  useUnifiedTopology: true
})
  .then(() => {
    console.log('Database Connected'); // <-- required log message
    // Start server after DB connected
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err.message);
    process.exit(1);
  });
