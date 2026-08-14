import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
fs.mkdirSync(dataDir, { recursive: true });

const dbPath = path.join(dataDir, "aurashelf.db");

const globalForDb = globalThis as unknown as {
  aurashelfDb?: Database.Database;
};

export function getDb(): Database.Database {
  if (!globalForDb.aurashelfDb) {
    const db = new Database(dbPath);
    db.pragma("journal_mode = WAL");
    db.pragma("foreign_keys = ON");
    db.exec(`
      CREATE TABLE IF NOT EXISTS items (
        id        INTEGER PRIMARY KEY AUTOINCREMENT,
        title     TEXT NOT NULL,
        type      TEXT NOT NULL CHECK (type IN ('book','movie')),
        genre     TEXT,
        mood      TEXT,
        rating    INTEGER CHECK (rating BETWEEN 1 AND 5),
        status    TEXT NOT NULL DEFAULT 'want' CHECK (status IN ('want','current','completed')),
        coverUrl  TEXT,
        notes     TEXT,
        favorite  INTEGER NOT NULL DEFAULT 0,
        createdAt TEXT NOT NULL DEFAULT (datetime('now')),
        updatedAt TEXT NOT NULL DEFAULT (datetime('now'))
      );
    `);
    globalForDb.aurashelfDb = db;
  }
  return globalForDb.aurashelfDb;
}