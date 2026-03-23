module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/tests'],
  testMatch: ['**/*.test.ts'],
  moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
  transform: {
    '^.+\\.tsx?$': ['ts-jest', {
      tsconfig: {
        module: 'commonjs',
        moduleResolution: 'Node16',
        esModuleInterop: true,
        target: 'ES2020',
        skipLibCheck: true,
        types: ['jest', 'node'],
        ignoreDeprecations: '6.0'
      },
      isolatedModules: true
    }]
  }
};