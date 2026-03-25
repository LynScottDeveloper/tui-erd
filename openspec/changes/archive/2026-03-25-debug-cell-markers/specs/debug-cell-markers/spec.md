## ADDED Requirements

### Requirement: Debug mode shows cell corner markers
When debug mode is enabled (NODE_ENV=development and --debug flag), the renderer SHALL display colored '+' markers at the top-right corner of every grid cell to visualize the cell structure.

#### Scenario: Table cell shows green corner marker
- **WHEN** debug mode is enabled and a table cell exists at grid position (gx, gy) where gx%2===1 and gy%2===1
- **THEN** a green '+' character SHALL appear at position (cell.x + cell.width - 1, cell.y)

#### Scenario: Spacing cell shows blue corner marker
- **WHEN** debug mode is enabled and a spacing cell exists at any other grid position
- **THEN** a blue '+' character SHALL appear at position (cell.x + cell.width - 1, cell.y)

#### Scenario: Checkpoints show '@' markers
- **WHEN** debug mode is enabled and checkpoint positions exist in the grid
- **THEN** green '@' characters SHALL appear at checkpoint centers (existing behavior)

#### Scenario: Corner markers are not placed on occupied cells
- **WHEN** debug mode is enabled and the corner position is already occupied by table content or relationship lines
- **THEN** the marker SHALL NOT be placed (skip to avoid visual clutter)

#### Scenario: Debug flag only available in development mode
- **WHEN** NODE_ENV is not 'development' and --debug flag is used
- **THEN** the CLI SHALL reject the option with an "unknown option" error

#### Scenario: Debug flag visible in help during development
- **WHEN** NODE_ENV is 'development' and --help is used
- **THEN** the help output SHALL include the -d, --debug option