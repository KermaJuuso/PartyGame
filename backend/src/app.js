const express = require('express');
const path = require('path');


const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, '../../frontend')));

//Routes
app.use('/api/player', require('./routes/publicRoutes'));
app.use('/api/admin', require('./routes/adminRoutes'));

// Error handling middleware
//app.use(require('middleware/errorMiddleware'));

module.exports = app;