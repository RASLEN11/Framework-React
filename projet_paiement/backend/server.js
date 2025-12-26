const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// Import routes
const authRoutes = require('./routes/authRoutes.js');
const usersRoutes = require('./routes/usersRoutes.js');
const comptablesRoutes = require('./routes/comptablesRoutes.js');
const coordinateursRoutes = require('./routes/coordinateursRoutes.js');
const formateursRoutes = require('./routes/formateursRoutes.js');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Register routes

app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/comptables', comptablesRoutes);
app.use('/api/coordinateurs', coordinateursRoutes);
app.use('/api/formateurs', formateursRoutes);

// Default route
app.get('/', (req, res) => {
  res.send('Server is running');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});