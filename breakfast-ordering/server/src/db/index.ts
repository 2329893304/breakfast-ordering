import initSqlJs, { Database as SqlJsDatabase, SqlJsStatic } from 'sql.js';
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(__dirname, '..', '..', 'breakfast.db');

let SQL: SqlJsStatic;
let _db: SqlJsDatabase;

function saveToFile() {
  fs.writeFileSync(DB_PATH, _db.export());
}

class PreparedStatement {
  constructor(
    private sql: string,
    private db: SqlJsDatabase,
    private save: () => void
  ) {}

  run(...params: any[]): { lastInsertRowid: number; changes: number } {
    const flatParams = params.length === 1 && typeof params[0] === 'object' && !Array.isArray(params[0])
      ? Object.values(params[0] as Record<string, any>)
      : params;
    this.db.run(this.sql, flatParams);
    const rowResult = this.db.exec('SELECT last_insert_rowid()');
    const rowid = rowResult.length > 0 ? Number(rowResult[0].values[0][0]) : 0;
    const changes = this.db.getRowsModified();
    this.save();
    return { lastInsertRowid: rowid, changes };
  }

  get(...params: any[]): any | undefined {
    const flatParams = params.length === 1 && typeof params[0] === 'object' && !Array.isArray(params[0])
      ? Object.values(params[0] as Record<string, any>)
      : params;
    const stmt = this.db.prepare(this.sql);
    stmt.bind(flatParams);
    if (stmt.step()) {
      const cols = stmt.getColumnNames();
      const vals = stmt.get();
      stmt.free();
      const row: any = {};
      cols.forEach((c, i) => { row[c] = vals[i]; });
      return row;
    }
    stmt.free();
    return undefined;
  }

  all(...params: any[]): any[] {
    const flatParams = params.length === 1 && typeof params[0] === 'object' && !Array.isArray(params[0])
      ? Object.values(params[0] as Record<string, any>)
      : params;
    const results = this.db.exec(this.sql, flatParams);
    if (!results.length) return [];
    const { columns, values } = results[0];
    return values.map(row => {
      const obj: any = {};
      columns.forEach((c, i) => { obj[c] = row[i]; });
      return obj;
    });
  }
}

class DbWrapper {
  get db(): SqlJsDatabase { return _db; }

  prepare(sql: string): PreparedStatement {
    return new PreparedStatement(sql, _db, saveToFile);
  }

  exec(sql: string): void {
    _db.exec(sql);
    saveToFile();
  }
}

export async function initDb(): Promise<DbWrapper> {
  SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const buffer = fs.readFileSync(DB_PATH);
    _db = new SQL.Database(buffer);
  } else {
    _db = new SQL.Database();
  }

  _db.run('PRAGMA foreign_keys = ON');

  _db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'user' CHECK(role IN ('user', 'admin')),
      createdAt TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS products (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('staple', 'drink', 'snack', 'combo')),
      price REAL NOT NULL,
      image TEXT DEFAULT '🍽️',
      description TEXT DEFAULT '',
      isPopular INTEGER DEFAULT 0,
      isAvailable INTEGER DEFAULT 1
    );
    CREATE TABLE IF NOT EXISTS orders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      userId INTEGER NOT NULL,
      items TEXT NOT NULL,
      totalPrice REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK(status IN ('pending', 'preparing', 'completed')),
      pickupMethod TEXT NOT NULL CHECK(pickupMethod IN ('dine-in', 'takeaway')),
      note TEXT DEFAULT '',
      createdAt TEXT DEFAULT (datetime('now')),
      FOREIGN KEY (userId) REFERENCES users(id)
    );
  `);
  saveToFile();

  return new DbWrapper();
}

let dbInstance: DbWrapper;

export async function getDb(): Promise<DbWrapper> {
  if (!dbInstance) {
    dbInstance = await initDb();
  }
  return dbInstance;
}

// default export for ease of use — but callers should await getDb() first
// provided as an async getter pattern
const db = new Proxy({} as DbWrapper, {
  get(_target, prop) {
    if (!dbInstance) throw new Error('Database not initialized. Call initDb() or getDb() first.');
    return (dbInstance as any)[prop];
  },
});

export default db as DbWrapper;
