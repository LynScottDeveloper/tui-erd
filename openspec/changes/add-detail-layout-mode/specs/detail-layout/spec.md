## ADDED Requirements

### Requirement: Detail layout mode
The layout engine SHALL support a `detail` mode that renders tables as a vertical list with enhanced field information.

#### Scenario: Detail mode single column layout
- **WHEN** layout mode is `detail`
- **THEN** tables are placed in a single column with spacing cells between rows

#### Scenario: Detail mode table pattern
- **WHEN** layout mode is `detail`
- **THEN** each table row follows pattern: [spacing cell][table cell][spacing cell]

#### Scenario: Detail mode horizontal centering
- **WHEN** layout mode is `detail`
- **THEN** each table SHALL be horizontally centered within max-width

### Requirement: Relationship lines suppressed
In detail mode, relationship lines SHALL NOT be rendered.

#### Scenario: No lines in detail mode
- **WHEN** layout mode is `detail`
- **THEN** no relationship lines SHALL appear in the output

### Requirement: Enhanced field columns
Tables in detail mode SHALL display additional metadata for each field.

#### Scenario: Field type displayed
- **WHEN** a field has a data type
- **THEN** the type SHALL appear in the field row

#### Scenario: Field index displayed
- **WHEN** a field is indexed
- **THEN** the index name SHALL appear in the field row, or "INDEX" if unnamed

#### Scenario: Field uniqueness displayed
- **WHEN** a field has a unique constraint
- **THEN** "YES" SHALL appear in the unique column, otherwise "-"

#### Scenario: Field nullability displayed
- **WHEN** a field is required (NOT NULL)
- **THEN** "NOT NULL" SHALL appear, otherwise "NULL"

#### Scenario: Field default value displayed
- **WHEN** a field has a default value
- **THEN** the default value SHALL appear, otherwise "-"

### Requirement: Isolated layout engines
Each layout mode SHALL use a separate layout engine to ensure existing modes are not affected.

#### Scenario: Spaced mode unchanged
- **WHEN** layout mode is `spaced`
- **THEN** the behavior SHALL remain identical to before this change

#### Scenario: Compact mode unchanged
- **WHEN** layout mode is `compact`
- **THEN** the behavior SHALL remain identical to before this change

#### Scenario: Detail mode isolated
- **WHEN** layout mode is `detail`
- **THEN** changes to detail mode SHALL NOT affect spaced or compact mode behavior

### Requirement: CLI options apply to detail mode
The CLI options --inverted, --color, --debug, --stats SHALL function identically in detail mode as in other modes.

#### Scenario: Inverted option in detail mode
- **WHEN** --inverted flag is used with detail mode
- **THEN** the output colors SHALL be inverted

#### Scenario: Color option in detail mode
- **WHEN** --color flag is used with detail mode
- **THEN** the output SHALL use specified color scheme

#### Scenario: Debug option in detail mode
- **WHEN** --debug flag is used with detail mode
- **THEN** debug information SHALL be displayed

#### Scenario: Stats option in detail mode
- **WHEN** --stats flag is used with detail mode
- **THEN** statistics SHALL be displayed