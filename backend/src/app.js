const express = require('express');
const path = require('path');


const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, '../../frontend')));

//Routes
app.use('/api/quests', require('./routes/questRoutes'));


// Error handling middleware
//app.use(require('middleware/errorMiddleware'));

module.exports = app;