export default {
  displayName: 'auth',
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/*.spec.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleNameMapper: {
    '^@task-mgmt/data$': '<rootDir>/../data/src/index.ts',
    '^@task-mgmt/data/(.*)$': '<rootDir>/../data/src/$1',
  },
};
