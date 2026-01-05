const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config();
const connectDB = require('./src/config/database');

const app = express();
const PORT = process.env.PORT || 3001;

connectDB();

app.use(helmet());
app.use(cors());
app.use(express.json());

const raffleRoutes = require('./src/routes/raffleRoutes');
const residentRoutes = require('./src/routes/residentRoutes');
const spotRoutes = require('./src/routes/spotRoutes');

app.use('/api/raffle', raffleRoutes);
app.use('/api/residents', residentRoutes);
app.use('/api/spots', spotRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Parking Lot API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

module.exports = app;
