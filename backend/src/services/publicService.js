const Quest = require('../models/quest');

class PublicService {
    getAllQuests() {
        return Quest.all();
    }

    getRandomQuest() {
        return Quest.randomQuest();
    }

}

module.exports = new PublicService();