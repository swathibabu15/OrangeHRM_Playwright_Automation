require('dotenv').config();

const environment = {
  baseURL: process.env.BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  loginPath: process.env.LOGIN_PATH || '/web/index.php/auth/login',
  username: process.env.TEST_USERNAME || 'Admin',
  password: process.env.TEST_PASSWORD || 'admin123'
};

module.exports = { environment };
