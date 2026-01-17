const QuestService = require('../services/questService');

class QuestController {

    static fetchRandomQuest(req, res) {
        try {
            const quest = QuestService.getRandomQuest();
            console.log("Responded with random quest");
            res.json(quest);
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

    static allQuests(req, res) {
        try {
            const data = QuestService.getAllQuests();
            res.json(data);
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

    static delete(req, res) {
        try {
            const data = QuestService.deleteQuest(req.params.id);
            res.json({message: data});
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

    static create(req, res) {
        try {
            const { question, answer } = req.body;
            const newQuest = QuestService.createQuest(question, answer);
            res.status(201).json(newQuest);
        } catch (e) {
            res.status(500).json({message: e.message});
        }
    }
}

module.exports = QuestController;