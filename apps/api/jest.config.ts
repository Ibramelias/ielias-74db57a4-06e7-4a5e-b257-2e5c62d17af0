export default {
  displayName: 'api',
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/*.spec.ts'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.spec.json' }],
  },
  moduleNameMapper: {
    '^@task-mgmt/data$': '<rootDir>/../../libs/data/src/index.ts',
    '^@task-mgmt/data/(.*)$': '<rootDir>/../../libs/data/src/$1',
    '^@task-mgmt/auth$': '<rootDir>/../../libs/auth/src/index.ts',
    '^@task-mgmt/auth/(.*)$': '<rootDir>/../../libs/auth/src/$1',
  },
};
