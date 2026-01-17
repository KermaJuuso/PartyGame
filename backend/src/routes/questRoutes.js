const express = require('express');
const QuestController = require('../controllers/questController');
const router = express.Router();

router.get('/', QuestController.fetchRandomQuest);

module.exports = router;
