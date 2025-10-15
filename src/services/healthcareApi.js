const axios = require('axios');
const config = require('../config');

const apiClient = axios.create({
  baseURL: config.api.baseUrl,
  headers: {
    'x-api-key': config.api.apiKey,
  },
});

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const fetchPatientPage = async (page = 1, limit = 10, maxRetries = 3) => {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const response = await apiClient.get('/patients', { params: { page, limit } });
      return response.data;
    } catch (error) {
      const isRetryable = error.response && (error.response.status === 429 || error.response.status >= 500);
      if (isRetryable && attempt < maxRetries) {
        console.warn(`Attempt ${attempt} failed with status ${error.response.status}. Retrying in 1 second...`);
        await delay(5000);
      } else {
        console.error(`Failed to fetch patient data after ${maxRetries} attempts.`);
        throw new Error('External API is unavailable or request failed permanently.');
      }
    }
  }
};

const fetchAllPatients = async () => {
  let allPatients = [];
  let currentPage = 1;
  let hasNext = true;
  console.log('Starting to fetch all patient data...');
  while (hasNext) {
    const response = await fetchPatientPage(currentPage);
    if (response && response.data) {
      allPatients = allPatients.concat(response.data);
      hasNext = response.pagination?.hasNext || false;
      console.log(`Fetched page ${currentPage}. Total patients so far: ${allPatients.length}. Has next page: ${hasNext}`);
      currentPage++;
    } else {
      hasNext = false;
      console.warn('Received an empty or malformed response page. Stopping pagination.');
    }
    await delay(200);
  }
  console.log(`Finished fetching. Total patients found: ${allPatients.length}`);
  return allPatients;
};

module.exports = { fetchAllPatients };