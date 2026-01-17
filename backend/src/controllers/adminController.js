const AdminService = require('../services/adminService');

class AdminController {

    static delete(req, res) {
        try {
            const data = AdminService.deleteQuest(req.params.id);
            res.json({message: data});
        } catch (e) {
            res.status(404).json({message: e.message});
        }
    }

    static create(req, res) {
        try {
            const { question, answer } = req.body;
            const newQuest = AdminService.createQuest(question, answer);
            res.status(201).json(newQuest);
        } catch (e) {
            res.status(500).json({message: e.message});
        }
    }
}

module.exports = AdminController;