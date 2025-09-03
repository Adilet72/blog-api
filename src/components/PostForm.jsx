import { useState } from "react";

export default function PostForm({ onSubmit, initial, compact = false }) {
    const [title, setTitle] = useState(initial?.title || "");
    const [content, setContent] = useState(initial?.content || "");
    const [category, setCategory] = useState(initial?.category || "");
    const [tags, setTags] = useState((initial?.tags || []).join(", "));

    const reset = () => {
        setTitle(""); setContent(""); setCategory(""); setTags("");
    };

    const submit = (e) => {
        e.preventDefault();
        const payload = {
            title: title.trim(),
            content: content.trim(),
            category: category.trim(),
            tags: tags.split(",").map(t => t.trim()).filter(Boolean)
        };
        if (!payload.title || !payload.content || !payload.category) {
            alert("Заполни title, content и category"); return;
        }
        onSubmit(payload);
        if (!compact) reset();
    };

    return (
        <form className="form" onSubmit={submit}>
            {!compact && <h3 style={{ margin: "4px 2px 6px" }}>Создать пост</h3>}
            <div className="row">
                <input className="input" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} />
                <input className="input" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
            </div>
            <textarea className="textarea" placeholder="Content…" value={content} onChange={e => setContent(e.target.value)} />
            <div className="hint">Tags через запятую: <code>tech, programming</code></div>
            <input className="input" placeholder="Tags" value={tags} onChange={e => setTags(e.target.value)} />
            <div style={{ display: "flex", gap: 10 }}>
                <button className="btn" type="submit">{compact ? "Сохранить" : "Создать пост"}</button>
                {!compact && <button className="btn secondary" type="button" onClick={reset}>Очистить</button>}
            </div>
        </form>
    );
}
