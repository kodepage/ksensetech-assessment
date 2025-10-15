const calculateBloodPressureScore = (bp) => {
  if (typeof bp !== 'string' || !bp.includes('/')) {
    return { score: 0, isIssue: true };
  }
  const parts = bp.split('/');
  const systolic = parseInt(parts[0], 0);
  const diastolic = parseInt(parts[1], 0);
  if (isNaN(systolic) || isNaN(diastolic) || systolic <= 0 || diastolic <= 0) {
    return { score: 0, isIssue: true };
  }
  if (systolic >= 140 || diastolic >= 90) return { score: 3, isIssue: false };
  if (systolic >= 130 || diastolic >= 80) return { score: 2, isIssue: false };
  if (systolic >= 120 && diastolic < 80) return { score: 1, isIssue: false };
  if (systolic < 120 && diastolic < 80) return { score: 0, isIssue: false };
  return { score: 0, isIssue: true };
};

const calculateTemperatureScore = (temp) => {
  const tempValue = parseFloat(temp);
  if (isNaN(tempValue)) {
    return { score: 0, isIssue: true };
  }
  if (tempValue >= 101) return { score: 2, isIssue: false };
  if (tempValue >= 99.6) return { score: 1, isIssue: false };
  return { score: 0, isIssue: false };
};

const calculateAgeScore = (age) => {
  const ageValue = parseInt(age, 10);
  if (isNaN(ageValue)) {
    return { score: 0, isIssue: true };
  }
  if (ageValue > 65) return { score: 2, isIssue: false };
  if (ageValue >= 40) return { score: 1, isIssue: false };
  if (ageValue < 40) return { score: 0, isIssue: false };
  return { score: 0, isIssue: true };
};

module.exports = {
  calculateBloodPressureScore,
  calculateTemperatureScore,
  calculateAgeScore,
};