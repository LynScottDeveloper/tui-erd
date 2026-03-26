## MODIFIED Requirements

### Requirement: Layout modes available
**Updated Text:** The layout engine SHALL support three modes: `spaced`, `compact`, and `detail`.

#### Scenario: Spaced mode
- **WHEN** --layout=spaced is specified
- **THEN** the diagram uses full terminal width

#### Scenario: Compact mode
- **WHEN** --layout=compact is specified
- **THEN** the diagram uses smaller spacing with optional padding

#### Scenario: Detail mode
- **WHEN** --layout=detail is specified
- **THEN** tables render as vertical list with enhanced field info, no relationship lines