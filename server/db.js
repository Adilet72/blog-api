import sqlite3 from "sqlite3";
sqlite3.verbose();

const db = new sqlite3.Database(":memory:");

// Создаём таблицу постов
db.serialize(() => {
  db.run(`
    CREATE TABLE posts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      category TEXT NOT NULL,
      tags TEXT,
      createdAt TEXT NOT NULL,
      updatedAt TEXT NOT NULL
    )
  `);
});

export default db;
