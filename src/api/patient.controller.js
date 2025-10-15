const { processPatients } = require('../services/patientProcessor');

const getPatientAnalysis = async (req, res, next) => {
  try {
    const analysisResults = await processPatients();
    res.status(200).json(analysisResults);
  } catch (error) {
    next(error); // Pass errors to the global error handler
  }
};

module.exports = { getPatientAnalysis };