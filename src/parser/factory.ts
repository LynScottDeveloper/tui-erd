import { IR } from "../types";
import { DatabaseType, SqlParser, ParserOptions } from "./base-parser";
import { SqliteAdapter } from "./adapters/sqlite-adapter";
import { MysqlAdapter } from "./adapters/mysql-adapter";
import { PostgresAdapter } from "./adapters/postgres-adapter";
import { OracleAdapter } from "./adapters/oracle-adapter";
import { SqlserverAdapter } from "./adapters/sqlserver-adapter";
import { MariadbAdapter } from "./adapters/mariadb-adapter";

/**
 * Factory for creating database-specific SQL parsers.
 * Selects the appropriate parser adapter based on database type.
 * Can also auto-detect database type from SQL content patterns.
 */
export class ParserFactory {
  static create(dbType: DatabaseType, _options?: ParserOptions): SqlParser {
    switch (dbType) {
      case "sqlite":
        return new SqliteAdapter();
      case "mysql":
        return new MysqlAdapter();
      case "postgres":
        return new PostgresAdapter();
      case "oracle":
        return new OracleAdapter();
      case "sqlserver":
        return new SqlserverAdapter();
      case "mariadb":
        return new MariadbAdapter();
      default:
        return new SqliteAdapter();
    }
  }

  static detect(sqlContent: string): SqlParser {
    const upperContent = sqlContent.toUpperCase();

    if (
      /SERIAL|BIGSERIAL|SMALLSERIAL/i.test(upperContent) ||
      /UUID/i.test(upperContent)
    ) {
      return new PostgresAdapter();
    }

    if (/AUTO_INCREMENT/i.test(upperContent)) {
      if (/ENGINE\s*=/i.test(upperContent)) {
        return new MariadbAdapter();
      }
      return new MysqlAdapter();
    }

    if (/IDENTITY\s*\(/i.test(upperContent)) {
      return new SqlserverAdapter();
    }

    if (/VARCHAR2|NUMBER\s*\(|\.CLOB|\.BLOB/i.test(upperContent)) {
      return new OracleAdapter();
    }

    return new SqliteAdapter();
  }

  static parse(
    sqlContent: string,
    options?: { dbType?: DatabaseType } & ParserOptions,
  ): IR {
    let parser: SqlParser;

    if (options?.dbType) {
      parser = ParserFactory.create(options.dbType, options);
    } else {
      parser = ParserFactory.detect(sqlContent);
    }

    return parser.parse(sqlContent);
  }
}
