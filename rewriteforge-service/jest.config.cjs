/** @type {import('jest').Config} */
module.exports = {
  testEnvironment: 'node',
  rootDir: 'dist-tests',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.js'],
  moduleFileExtensions: ['js', 'json'],
  clearMocks: true
};


