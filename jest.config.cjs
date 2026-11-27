module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: ['src/**/*.js'],
  coveragePathIgnorePatterns: ['node_modules', '.internal'],
  coverageThreshold: {
    global: {
      lines: 35,
      functions: 10,
      branches: 35,
      statements: 35,
    },
  },
  transform: {},
  testPathIgnorePatterns: ['node_modules'],
};
