module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.js'],
  collectCoverageFrom: ['src/**/*.js'],
  coveragePathIgnorePatterns: ['node_modules', '.internal'],
  coverageThreshold: {
    global: {
      lines: 40,
      functions: 40,
      branches: 40,
      statements: 40,
    },
  },
  transform: {},
  testPathIgnorePatterns: ['node_modules'],
};
