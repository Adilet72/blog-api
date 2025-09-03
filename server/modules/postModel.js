import db from "../db.js";

export const createPost = (post, callback) => {
  const { title, content, category, tags } = post;
  const now = new Date().toISOString();

  db.run(
    `INSERT INTO posts (title, content, category, tags, createdAt, updatedAt) VALUES (?, ?, ?, ?, ?, ?)`,
    [title, content, category, JSON.stringify(tags), now, now],
    function (err) {
      callback(err, { id: this.lastID, ...post, createdAt: now, updatedAt: now });
    }
  );
};

export const getAllPosts = (term, callback) => {
  let query = "SELECT * FROM posts";
  let params = [];

  if (term) {
    query += " WHERE title LIKE ? OR content LIKE ? OR category LIKE ?";
    params = [`%${term}%`, `%${term}%`, `%${term}%`];
  }

  db.all(query, params, (err, rows) => {
    rows.forEach(row => {
      row.tags = JSON.parse(row.tags || "[]");
    });
    callback(err, rows);
  });
};

export const getPostById = (id, callback) => {
  db.get("SELECT * FROM posts WHERE id = ?", [id], (err, row) => {
    if (row) row.tags = JSON.parse(row.tags || "[]");
    callback(err, row);
  });
};

export const updatePost = (id, post, callback) => {
  const { title, content, category, tags } = post;
  const now = new Date().toISOString();

  db.run(
    `UPDATE posts SET title=?, content=?, category=?, tags=?, updatedAt=? WHERE id=?`,
    [title, content, category, JSON.stringify(tags), now, id],
    function (err) {
      if (this.changes === 0) return callback(null, null);
      callback(err, { id, ...post, updatedAt: now });
    }
  );
};

export const deletePost = (id, callback) => {
  db.run("DELETE FROM posts WHERE id=?", [id], function (err) {
    callback(err, this.changes > 0);
  });
};
