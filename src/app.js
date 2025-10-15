const express = require('express');
const patientRoutes = require('./api/patient.routes');
const errorHandler = require('./utils/errorHandler');

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Patient Risk Scoring API is running. Visit /api/analysis to process data.');
});

app.use('/api', patientRoutes);

app.use(errorHandler);

module.exports = app;