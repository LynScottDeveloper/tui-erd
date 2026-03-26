## 1. CLI Option Addition

- [x] 1.1 Add "detail" to --layout enum options
- [x] 1.2 Add validation for detail mode

## 2. Detail Layout Grid Structure

- [x] 2.1 Implement 3-column grid pattern for detail mode: [spacing][table][spacing]
- [x] 2.2 Add row height calculation for alternating table/spacing rows
- [x] 2.3 Implement horizontal centering: offsetX = (maxWidth - tableWidth) / 2

## 3. Table Field Metadata Rendering

- [x] 3.1 Add field type column to table rendering
- [x] 3.2 Add field index column (show index name or "INDEX")
- [x] 3.3 Add field uniqueness column (show "YES" or "-")
- [x] 3.4 Add field nullability column (show "NOT NULL" or "NULL")
- [x] 3.5 Add field default value column (show value or "-")

## 4. Relationship Line Suppression

- [x] 4.1 Add layout mode check in line rendering
- [x] 4.2 Skip all line rendering when mode is detail

## 5. Integration and Testing

- [x] 5.1 Integrate detail mode into main layout engine
- [x] 5.2 Test with various table schemas
- [x] 5.3 Verify all field metadata displays correctly
