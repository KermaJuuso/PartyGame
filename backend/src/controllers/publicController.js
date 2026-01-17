const PublicService = require('../services/publicService');

class PublicController {

    static allQuests(req, res) {
        try {
            const data = PublicService.getAllQuests();
            res.json(data);
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

    static fetchRandomQuest(req, res) {
        try {
            const quest = PublicService.getRandomQuest();
            console.log("Responded with random quest");
            res.json(quest);
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

}

module.exports = PublicController;