const Profile = require('../models/profileModel');

const getAll = (req, res) => {
    res.json(Profile.findAll());
};

const getById = (req, res) => {
    const profile = Profile.findById(Number(req.params.id));
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
};

const create = (req, res) => {
    const { name, email, title, biography } = req.body;
    res.status(201).json(Profile.create({ name, email, title, biography }));
};

const update = (req, res) => {
    const { name, email, title, biography } = req.body;
    const profile = Profile.update(Number(req.params.id), { name, email, title, biography });
    if (!profile) return res.status(404).json({ error: 'Profile not found' });
    res.json(profile);
};

const remove = (req, res) => {
    const deleted = Profile.remove(Number(req.params.id));
    if (!deleted) return res.status(404).json({ error: 'Profile not found' });
    res.json({ message: 'Profile deleted' });
};

module.exports = { getAll, getById, create, update, remove };
