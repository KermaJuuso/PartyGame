const express = require('express');
const QuestController = require('../controllers/questController');
const router = express.Router();

router.get('/', QuestController.index);
router.get('/random', QuestController.fetchRandomQuest);
router.delete('/:id', QuestController.delete);
router.post('/', QuestController.create);

module.exports = router;
