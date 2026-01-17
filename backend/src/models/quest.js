const data = require("./questions");

class Quest {
    
    static all() {
        return data;
    }

    // NOTE: Carefull with delete
    static randomQuest() {
        const size = data.length;
        const randomIndex = Math.floor(Math.random() * size);
        return data[randomIndex];
    }

    static delete(id) {
        let quest = data.find((quest) => quest.id === parseInt(id));

        if (!quest) {
            throw new Error(`Quest with id ${id} not found.`);
        }

        const index = data.indexOf(quest);
        data.splice(index, 1);

        return `Succesfully removed quest ${id}`;
    }

    static create(quest, ans) {
        let newQuest = {
            id: this.nextId(),
            question: quest,
            answer: ans
        }

        data.push(newQuest);
        return newQuest;
    }

    static nextId() {
        let max = 1;
        data.forEach(quest => {
            if(quest.id > max) {
                max = quest.id;
            }
        });
        return ++max;
    }
}

module.exports = Quest;