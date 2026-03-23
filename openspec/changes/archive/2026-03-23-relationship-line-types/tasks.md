## 1. Relationship Cardinality Detection

- [x] 1.1 Add method to determine if relationship is one-to-many
- [x] 1.2 Add method to determine if relationship is many-to-one
- [x] 1.3 Add method to determine if relationship is many-to-many

## 2. Line Notation Drawing

- [x] 2.1 Draw `>` or `<` for "one" side of relationship (pointing to the table with the PK field)
- [x] 2.2 Draw `*` crow's foot for "many" side 
- [x] 2.3 Draw `>` or `<` for arrow notation
- [x] 2.4 Implement line endings based on relationship type

## 3. Sideways-First Routing

- [x] 3.1 Modify routing to start horizontally from table edge
- [x] 3.2 Route to spacing column before vertical movement
- [x] 3.3 Calculate vertical path at spacing column center
- [x] 3.4 Complete horizontal route to target table

## 4. Line Collision Avoidance

- [x] 4.1 Track occupied line segments in spacing column
- [x] 4.2 Offset lines vertically when direct path blocked
- [x] 4.3 Ensure offset lines still route correctly

## 5. Table Collision Prevention

- [x] 5.1 Check all line segments against table bounds
- [x] 5.2 Ensure lines never overlap table cells
- [x] 5.3 Verify routing stays within spacing cells

## 6. Testing

- [x] 6.1 Test one-to-many notation renders correctly
- [x] 6.2 Test many-to-one notation renders correctly
- [x] 6.3 Test many-to-many notation renders correctly
- [x] 6.4 Test line collision avoidance
- [x] 6.5 Run existing tests to ensure no regressions
