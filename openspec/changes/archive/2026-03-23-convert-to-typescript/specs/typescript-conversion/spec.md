## ADDED Requirements

### Requirement: TypeScript configuration SHALL be valid
The project SHALL have a valid tsconfig.json file with appropriate settings for Node 18+.

#### Scenario: tsconfig.json exists and is valid
- **WHEN** TypeScript project is initialized
- **THEN** tsconfig.json SHALL exist with target: ES2022, module: CommonJS, strict: true

### Requirement: Type definitions SHALL exist for data models
The system SHALL define TypeScript interfaces for all data models.

#### Scenario: Column interface defined
- **WHEN** TypeScript types are created
- **THEN** Column interface SHALL have name: string and type: string properties

#### Scenario: ForeignKey interface defined
- **WHEN** TypeScript types are created
- **THEN** ForeignKey interface SHALL have column: string and references: { table: string, column: string }

#### Scenario: Table interface defined
- **WHEN** TypeScript types are created
- **THEN** Table interface SHALL have name, columns, primaryKey, and foreignKeys properties

#### Scenario: IR interface defined
- **WHEN** TypeScript types are created
- **THEN** IR (Intermediate Representation) interface SHALL have tables: Table[] property

### Requirement: Type definitions SHALL exist for CLI and config
The system SHALL define TypeScript interfaces for CLI options and configuration.

#### Scenario: CLIOptions interface defined
- **WHEN** TypeScript types are created
- **THEN** CLIOptions interface SHALL include file, type, color, stats, theme, maxWidth, layout

#### Scenario: Config interface defined
- **WHEN** TypeScript types are created
- **THEN** Config interface SHALL match CLIOptions with proper types and defaults

### Requirement: Renderer options SHALL be typed
The system SHALL define TypeScript interfaces for rendering options.

#### Scenario: RenderOptions interface defined
- **WHEN** TypeScript types are created
- **THEN** RenderOptions SHALL include color, stats, theme properties

#### Scenario: TablePosition interface defined
- **WHEN** TypeScript types are created
- **THEN** TablePosition SHALL include x and y coordinates

### Requirement: Project SHALL compile without errors
The TypeScript project SHALL compile without any type errors.

#### Scenario: TypeScript compiles successfully
- **WHEN** `tsc` command is run
- **THEN** no compilation errors SHALL occur

### Requirement: Project SHALL be executable with TypeScript
The project SHALL run correctly using TypeScript.

#### Scenario: CLI runs with ts-node
- **WHEN** `ts-node src/index.ts` is executed
- **THEN** the ERD diagram SHALL be generated correctly

### Requirement: Package.json SHALL support TypeScript
The package.json SHALL have proper TypeScript configuration for npm publishing.

#### Scenario: package.json has type field
- **WHEN** package.json is updated
- **THEN** "type": "module" or proper exports SHALL be configured for TypeScript