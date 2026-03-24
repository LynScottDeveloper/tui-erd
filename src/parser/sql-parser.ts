import { IR, Table } from '../types';
import { ParserFactory } from './factory';
import { DatabaseType, ParserOptions } from './base-parser';

export function parseSql(sqlContent: string, options?: { dbType?: DatabaseType } & ParserOptions): IR {
  return ParserFactory.parse(sqlContent, options);
}

export { SqlParser, ParserOptions, DatabaseType } from './base-parser';
export { ParserFactory } from './factory';
export { SqliteAdapter } from './adapters/sqlite-adapter';
export { MysqlAdapter } from './adapters/mysql-adapter';
export { PostgresAdapter } from './adapters/postgres-adapter';
export { OracleAdapter } from './adapters/oracle-adapter';
export { SqlserverAdapter } from './adapters/sqlserver-adapter';
export { MariadbAdapter } from './adapters/mariadb-adapter';
