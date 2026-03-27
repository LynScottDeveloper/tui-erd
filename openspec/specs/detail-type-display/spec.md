# detail-type-display Specification

## Purpose
TBD - created by archiving change parse-indexes-and-custom-types. Update Purpose after archive.
## Requirements
### Requirement: Display index names in detail layout
The system SHALL show index names next to indexed columns in detail layout mode.

#### Scenario: Show index indicator
- **WHEN** column has indexName: "idx_users_email" and --layout detail is used
- **THEN** output SHALL display "email VARCHAR(255) [idx_users_email]"

#### Scenario: Show unique index
- **WHEN** column has indexName from a UNIQUE index
- **THEN** output SHALL display "email VARCHAR(255) [idx_users_email!]" (with ! indicating unique)

### Requirement: Display custom type usage in detail layout
The system SHALL show the custom type name for columns using ENUM or alias types.

#### Scenario: Show ENUM type
- **WHEN** column has type "user_status" (a custom ENUM)
- **THEN** output SHALL display "status user_status" with enum values shown in a tooltip or secondary line

#### Scenario: Show alias type
- **WHEN** column has type "Phone" (a custom alias type)
- **THEN** output SHALL display "phone Phone" with underlying type in secondary info

### Requirement: Maintain backward compatibility
The system SHALL NOT break existing layouts when adding new display features.

#### Scenario: Spaced layout unchanged
- **WHEN** --layout spaced is used
- **THEN** output SHALL look the same as before (no index/type info shown)

#### Scenario: Compact layout unchanged
- **WHEN** --layout compact is used
- **THEN** output SHALL look the same as before (no index/type info shown)

