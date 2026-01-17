const Quest = require('../models/quest');

class AdminService {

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

module.exports = new AdminService();