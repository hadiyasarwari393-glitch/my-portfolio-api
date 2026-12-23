const Skill = require('../models/skillModel');

const getAll = (req, res) => {
    res.json(Skill.findAll());
};

const getById = (req, res) => {
    const skill = Skill.findById(Number(req.params.id));
    if (!skill) return res.status(404).json({ error: 'Skill not found' });
    res.json(skill);
};

const create = (req, res) => {
    const { name, level } = req.body;
    res.status(201).json(Skill.create({ name, level }));
};

const update = (req, res) => {
    const { name, level } = req.body;
    const skill = Skill.update(Number(req.params.id), { name, level });
    if (!skill) return res.status(404).json({ error: 'Skill not found' });
    res.json(skill);
};

const remove = (req, res) => {
    const deleted = Skill.remove(Number(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Skill not found' });
    res.json({ message: 'Skill deleted' });
};

module.exports = { getAll, getById, create, update, remove };
