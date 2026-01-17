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

    static index(req, res) {
        try {
            const data = Quest.all();
            res.json(data);
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

    static delete(req, res) {
        try {
            const data = Quest.delete(req.params.id);
            res.json({message: data});
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

    static create(req, res) {
        try {
            const { question, answer } = req.body;
            const newQuest = Quest.create(question, answer);
            res.status(201).json(newQuest);
        } catch (e) {
            res.status(500).json({message: e.message});
        }
    }
}

module.exports = QuestController;