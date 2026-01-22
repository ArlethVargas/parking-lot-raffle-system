const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const YAML = require('yamljs');

require('dotenv').config();
const connectDB = require('./src/config/database');

const authRoutes = require('./src/routes/authRoutes');
const raffleRoutes = require('./src/routes/raffleRoutes');
const residentRoutes = require('./src/routes/residentRoutes');
const spotRoutes = require('./src/routes/spotRoutes');

const swaggerDocument = YAML.load(path.join(__dirname, 'docs', 'swagger.yaml'));

const { authenticate, authorize } = require('./src/middleware/auth');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 3001;

if (process.env.NODE_ENV !== 'test') {
  connectDB(process.env.MONGO_URI);
}

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

app.use(
  '/api/raffle',
  authenticate,
  authorize('admin'),
  raffleRoutes,
);

app.use(
  '/api/spots',
  authenticate,
  authorize('admin'),
  spotRoutes,
);

app.use(
  '/api/residents',
  authenticate,
  residentRoutes,
);

app.get('/', (req, res) => {
  res.json({ message: 'Parking Lot API is running!' });
});

app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}

module.exports = app;
