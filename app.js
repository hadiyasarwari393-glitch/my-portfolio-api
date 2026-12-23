const express = require('express');
const logger = require('./middleware/logger');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const profileRoutes = require('./routes/profileRoutes');
const skillRoutes = require('./routes/skillRoutes');

const app = express();
const PORT = 3000;

app.use(logger);
app.use(express.json());
app.use('/api/profiles', profileRoutes);
app.use('/api/skills', skillRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'my portfolio API is working' });
});

app.use(notFound);      // after all routes
app.use(errorHandler);  // last

app.listen(PORT, () => {
    console.log(`server is running on the http://localhost:${PORT}`);
});
