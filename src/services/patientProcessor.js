const { fetchAllPatients } = require('./healthcareApi');
const {
  calculateBloodPressureScore,
  calculateTemperatureScore,
  calculateAgeScore,
} = require('./riskScorer');

const processPatients = async () => {
  const patients = await fetchAllPatients();
  const highRiskPatients = new Set();
  const feverPatients = new Set();
  const dataQualityIssues = new Set();

  patients.forEach((patient) => {
    const patientId = patient?.patient_id;
    if (!patientId) {
      console.warn('Found a patient record with no patient_id. Skipping.');
      return;
    }
    const bpResult = calculateBloodPressureScore(patient.blood_pressure);
    const tempResult = calculateTemperatureScore(patient.temperature);
    const ageResult = calculateAgeScore(patient.age);

    if (bpResult.isIssue || tempResult.isIssue || ageResult.isIssue) {
      dataQualityIssues.add(patientId);
    }

    const tempValue = parseFloat(patient.temperature);
    if (!isNaN(tempValue) && tempValue >= 99.6) {
      feverPatients.add(patientId);
    }
    
    const totalRiskScore = bpResult.score + tempResult.score + ageResult.score;
    if (totalRiskScore >= 4) {
      highRiskPatients.add(patientId);
    }
  });

  return {
    highRiskPatients: Array.from(highRiskPatients),
    feverPatients: Array.from(feverPatients),
    dataQualityIssues: Array.from(dataQualityIssues),
  };
};

module.exports = { processPatients };