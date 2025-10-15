const express = require('express');
const { getPatientAnalysis } = require('./patient.controller');

const router = express.Router();

router.get('/analysis', getPatientAnalysis);

module.exports = router;