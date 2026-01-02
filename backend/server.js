const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const raffleRoutes = require('./src/routes/raffleRoutes');

require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(helmet());
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Parking Lot API is running!' });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

app.use('/api/raffle', raffleRoutes);

module.exports = app;
