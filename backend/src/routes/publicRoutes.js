const express = require('express');
const PublicController = require('../controllers/publicController');
const router = express.Router();

router.get('/', PublicController.allQuests);
router.get('/random', PublicController.fetchRandomQuest);

module.exports = router;