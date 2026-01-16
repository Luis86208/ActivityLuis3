import { Injectable, OnModuleInit } from '@nestjs/common';
import * as sqlite3 from 'sqlite3';
import * as path from 'path';

@Injectable()
export class BooksService implements OnModuleInit {
  private db: sqlite3.Database;

  onModuleInit() {
    this.db = new sqlite3.Database(
      path.resolve(__dirname, '../../books.db'),
      (err) => {
        if (err) console.error(err.message);
        else console.log('Connected to SQLite database');
      },
    );

    this.db.run(`
      CREATE TABLE IF NOT EXISTS books (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        author TEXT NOT NULL,
        description TEXT
      )
    `);
  }

  findAll(): Promise<any[]> {
    return new Promise((resolve, reject) => {
      this.db.all('SELECT * FROM books', [], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
  }

  create(book: any): Promise<any> {
    const { title, author, description } = book;

    return new Promise((resolve, reject) => {
      const sql = `INSERT INTO books (title, author, description) VALUES (?, ?, ?)`;
      this.db.run(sql, [title, author, description || ''], function (err) {
        if (err) reject(err);
        else resolve({ id: this.lastID, title, author, description });
      });
    });
  }

  delete(id: number): Promise<boolean> {
    return new Promise((resolve, reject) => {
      this.db.run(`DELETE FROM books WHERE id = ?`, [id], function (err) {
        if (err) reject(err);
        else resolve(this.changes > 0);
      });
    });
  }
}
