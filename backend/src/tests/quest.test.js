const { expect } = require('chai');
const Quest = require('../models/quest');

describe('Quest Model', () => {
    
    beforeEach(() => {
        // Reset data before each test
        delete require.cache[require.resolve('../models/questions')];
    });

    it('should return all quests', () => {
        const allQuests = Quest.all();
        expect(allQuests).to.be.an('array');
        expect(allQuests).to.have.lengthOf(10);
    });

    it('should return a random quest with required properties', () => {
        const randomQuest = Quest.randomQuest();
        expect(randomQuest).to.exist;
        expect(randomQuest).to.have.property('id');
        expect(randomQuest).to.have.property('question');
        expect(randomQuest).to.have.property('answer');
    });

    it('should create a new quest with correct properties', () => {
        const initialLength = Quest.all().length;
        const newQuest = Quest.create('Test question?', 'Test answer');
        
        expect(newQuest).to.have.property('question', 'Test question?');
        expect(newQuest).to.have.property('answer', 'Test answer');
        expect(newQuest).to.have.property('id');
        expect(Quest.all().length).to.equal(initialLength + 1);
    });

    it('should delete a quest by id', () => {
        const initialLength = Quest.all().length;
        const result = Quest.delete(1);
        
        expect(result).to.include('Succesfully removed quest 1');
        expect(Quest.all().length).to.equal(initialLength - 1);
    });

    it('should throw error when deleting non-existent quest', () => {
        expect(() => Quest.delete(999)).to.throw('Quest with id 999 not found');
    });
});