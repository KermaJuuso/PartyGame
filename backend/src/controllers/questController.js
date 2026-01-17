const Quest = require('../models/quest');

class QuestController {

    static fetchRandomQuest(req, res) {
        try {
            const quest = Quest.randomQuest();
            console.log("Responded with random quest");
            res.json(quest);
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }
}

module.exports = QuestController;