const Quest = require('../models/quest');

class QuestService {
    getAllQuests() {
        return Quest.all();
    }

    getRandomQuest() {
        return Quest.randomQuest();
    }

    createQuest(question, answer) {
        if (!question || !answer) {
            throw new Error('Question and answer cannot be empty');
        }
        return Quest.create(question, answer);
    }

    deleteQuest(id) {
        return Quest.delete(id);
    }
}

module.exports = new QuestService();