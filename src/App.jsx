import { useEffect, useMemo, useState } from "react";
import PostForm from "./components/PostForm.jsx";
import PostList from "./components/PostList.jsx";

const API = "http://localhost:4000/api/posts";

export default function App() {
  const [posts, setPosts] = useState([]);
  const [term, setTerm] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async (q = "") => {
    setLoading(true);
    const url = q ? `${API}?term=${encodeURIComponent(q)}` : API;
    const res = await fetch(url);
    const data = await res.json();
    setPosts(data);
    setLoading(false);
  };

  useEffect(() => { load(); }, []);

  const onCreate = async (payload) => {
    const res = await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) { alert("Ошибка создания"); return; }
    await load(term);
  };

  const onUpdate = async (id, payload) => {
    const res = await fetch(`${API}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) { alert("Ошибка обновления"); return; }
    await load(term);
  };

  const onDelete = async (id) => {
    const res = await fetch(`${API}/${id}`, { method: "DELETE" });
    if (res.status !== 204) { alert("Не удалось удалить"); return; }
    await load(term);
  };

  const empty = useMemo(() => !loading && posts.length === 0, [loading, posts]);

  return (
    <div className="container">
      <header className="header">
        <div className="brand">
          <div className="logo" />
          <div>
            <div className="title">Blog API — Admin</div>
            <div className="subtitle">CRUD • поиск • чистый CSS</div>
          </div>
        </div>
        <div className="search card" style={{ padding: "10px" }}>
          <input
            placeholder="Поиск по title/content/category…"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && load(term)}
          />
          <button className="btn secondary" onClick={() => setTerm("")}>Сброс</button>
          <button className="btn" onClick={() => load(term)}>Найти</button>
        </div>
      </header>

      <div className="grid">
        <section className="card">
          <PostForm onSubmit={onCreate} />
        </section>

        <section className="card">
          <div className="list">
            {loading && <div className="empty">Загружаем…</div>}
            {empty && <div className="empty">Ничего не найдено</div>}
            <PostList posts={posts} onDelete={onDelete} onUpdate={onUpdate} />
          </div>
        </section>
      </div>
    </div>
  );
}
