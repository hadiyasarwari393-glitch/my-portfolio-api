const validateProfile = (req, res, next) => {
    const body = req.body || {};
    const required = ['name', 'email', 'title', 'biography'];
    const missing = required.filter((f) => typeof body[f] !== 'string' || body[f].trim() === '');

    if (missing.length > 0) {
        return res.status(400).json({ error: 'Missing or invalid fields', fields: missing });
    }
    if (!body.email.includes('@')) {
        return res.status(400).json({ error: 'Invalid email format' });
    }
    next();
};

module.exports = validateProfile;
