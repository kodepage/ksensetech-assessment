const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  port: process.env.PORT || 3000,
  api: {
    baseUrl: process.env.API_BASE_URL,
    apiKey: process.env.API_KEY,
  },
};