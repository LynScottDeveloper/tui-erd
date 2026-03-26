# help-text-update Specification

## Purpose
TBD - created by archiving change add-documentation-and-code-cleanup. Update Purpose after archive.
## Requirements
### Requirement: Help text matches CLI parser
The system SHALL have help text that accurately reflects CLI parser options.

#### Scenario: Stats option alignment
- **WHEN** help.ts is compared with cli/parser.ts
- **THEN** the help text SHALL match the actual --stats option description

#### Scenario: All options documented
- **WHEN** help.ts is displayed
- **THEN** all CLI options from parser.ts SHALL be present

#### Scenario: No typo in help text
- **WHEN** help.ts is displayed
- **THEN** there SHALL be no typos in option descriptions (e.g., `<value>` not `<value>`)

