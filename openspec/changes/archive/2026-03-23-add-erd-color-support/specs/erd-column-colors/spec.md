## ADDED Requirements

### Requirement: PK columns SHALL be rendered in light green when color is enabled
When the `--color on` flag is set (or default), primary key column names in the ERD output SHALL be wrapped in ANSI light green color codes.

#### Scenario: PK color applied with color enabled
- **WHEN** ERD is rendered with `--color on` (or default)
- **THEN** primary key column names SHALL appear in light green (`\x1b[92m`)

#### Scenario: PK color not applied with color disabled
- **WHEN** ERD is rendered with `--color off`
- **THEN** primary key column names SHALL appear in plain text without color codes

### Requirement: FK columns SHALL be rendered in light blue when color is enabled
When the `--color on` flag is set (or default), foreign key column names in the ERD output SHALL be wrapped in ANSI light blue color codes.

#### Scenario: FK color applied with color enabled
- **WHEN** ERD is rendered with `--color on` (or default)
- **THEN** foreign key column names SHALL appear in light blue (`\x1b[94m`)

#### Scenario: FK color not applied with color disabled
- **WHEN** ERD is rendered with `--color off`
- **THEN** foreign key column names SHALL appear in plain text without color codes

### Requirement: Columns that are both PK and FK SHALL show PK color
When a column is both a primary key and a foreign key, the PK color (light green) SHALL take precedence.

#### Scenario: PK+FK column shows PK color
- **WHEN** ERD is rendered with a column that is both PK and FK
- **THEN** the column SHALL be rendered in light green (PK color)

### Requirement: ERD output SHALL have vertical padding
The ERD diagram output SHALL include two empty lines before the diagram and two empty lines after the diagram.

#### Scenario: Padding added to output
- **WHEN** ERD diagram is generated
- **THEN** output SHALL start with two newlines, then the diagram, then two newlines

### Requirement: Existing notation preserved
The `*` prefix for PK columns and `(FK)` suffix for FK columns SHALL be preserved when adding colors.

#### Scenario: Existing notation preserved with colors
- **WHEN** ERD is rendered with color enabled
- **THEN** PK columns SHALL still show `* ` prefix AND FK columns SHALL still show `(FK)` suffix