import Database from 'better-sqlite3';
import path from 'path';

const dbFile = path.join(process.cwd(), 'data.sqlite');
const db = new Database(dbFile);

db.pragma('journal_mode = WAL');
db.exec(`
  CREATE TABLE IF NOT EXISTS posts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export async function listPosts(): Promise<{ id: number; title: string; created_at: string }[]> {
  const stmt = await db.prepare('SELECT id, title, created_at FROM posts ORDER BY id DESC LIMIT 50');
  return stmt.all() as any;
}

export function createPostRecord(title: string): number {
  const stmt = db.prepare('INSERT INTO posts (title) VALUES (?)');
  const info = stmt.run(title);
  return Number(info.lastInsertRowid);
}


