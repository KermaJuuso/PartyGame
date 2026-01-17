const express = require('express');
const QuestController = require('../controllers/questController');
const router = express.Router();

router.get('/', QuestController.allQuests);
router.get('/random', QuestController.fetchRandomQuest);
router.delete('/:id', QuestController.delete);
router.post('/', QuestController.create);

module.exports = router;
