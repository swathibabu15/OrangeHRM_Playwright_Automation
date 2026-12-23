const { environment } = require('../config/environment');

const users = {
  valid: {
    username: environment.username,
    password: environment.password
  },
  invalidUsername: {
    username: 'invalid_user_qa',
    password: environment.password
  },
  invalidPassword: {
    username: environment.username,
    password: 'wrong_password_qa'
  },
  invalidBoth: {
    username: 'invalid_user_qa',
    password: 'wrong_password_qa'
  }
};

module.exports = { users };
