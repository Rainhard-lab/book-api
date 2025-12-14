const express = require('express');
const path = require('path');
const bookRoutes = require('./routes/bookRoutes');
const logger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);
app.use('/images', express.static(path.join(__dirname, 'images')));

app.use('/books', bookRoutes);

app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(500).json({ message: 'Internal Server Error' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
