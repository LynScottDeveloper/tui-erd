## 1. Add CLI option for stats flag

- [x] 1.1 Add `-s, --stats [value]` option to program in src/index.js
- [x] 1.2 Import parseBooleanValue from utils/boolean-parser
- [x] 1.3 Parse stats value in main() function and pass to config

## 2. Update config to handle stats flag

- [x] 2.1 Add 'stats' to DEFAULT_CONFIG in src/config/index.js
- [x] 2.2 Add stats to validKeys in validateConfig
- [x] 2.3 Add stats to cliOverrides handling in loadConfig

## 3. Update ERDRenderer to display stats

- [x] 3.1 Update ERDRenderer constructor to accept stats option
- [x] 3.2 Create stats calculation method that counts tables, relationships, columns
- [x] 3.3 Create stats formatting method (properly aligned columns, no borders)
- [x] 3.4 Append stats table to output when stats is enabled

## 4. Test and verify

- [x] 4.1 Test `-s` flag enables stats display
- [x] 4.2 Test `--stats` flag enables stats display
- [x] 4.3 Test `--stats on` enables stats display
- [x] 4.4 Test `--stats off` disables stats display
- [x] 4.5 Test default (no flag) - stats should be off
- [x] 4.6 Verify stats table shows correct counts for sqlite-schema.sql