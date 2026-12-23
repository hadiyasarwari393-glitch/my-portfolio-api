const validateSkill = (req, res, next) => {
    const body = req.body || {};
    const required = ['name', 'level'];
    const missing = required.filter((f) => typeof body[f] !== 'string' || body[f].trim() === '');

    if (missing.length > 0) {
        return res.status(400).json({ error: 'Missing or invalid fields', fields: missing });
    }
    next();
};

module.exports = validateSkill;
