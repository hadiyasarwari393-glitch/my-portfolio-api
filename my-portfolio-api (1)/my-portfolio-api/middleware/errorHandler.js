const notFound = (req, res) => {
    res.status(404).json({ error: 'Route not found' });
};

const errorHandler = (err, req, res, next) => {
    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON format' });
    }
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
};

module.exports = { notFound, errorHandler };
