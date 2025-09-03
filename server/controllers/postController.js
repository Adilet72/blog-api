import {
  createPost,
  getAllPosts,
  getPostById,
  updatePost,
  deletePost,
} from "../modules/postModel.js";

export const create = (req, res) => {
  const { title, content, category, tags } = req.body;
  if (!title || !content || !category) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  createPost({ title, content, category, tags }, (err, post) => {
    if (err) return res.status(500).json({ error: err.message });
    res.status(201).json(post);
  });
};

export const getAll = (req, res) => {
  const term = req.query.term || null;
  getAllPosts(term, (err, posts) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(posts);
  });
};

export const getOne = (req, res) => {
  getPostById(req.params.id, (err, post) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!post) return res.status(404).json({ error: "Not found" });
    res.json(post);
  });
};

export const update = (req, res) => {
  updatePost(req.params.id, req.body, (err, post) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!post) return res.status(404).json({ error: "Not found" });
    res.json(post);
  });
};

export const remove = (req, res) => {
  deletePost(req.params.id, (err, success) => {
    if (err) return res.status(500).json({ error: err.message });
    if (!success) return res.status(404).json({ error: "Not found" });
    res.status(204).end();
  });
};
