import { useMemo, useState } from "react";
import PostForm from "./PostForm.jsx";

export default function PostList({ posts, onDelete, onUpdate }) {
    if (!posts?.length) return null;
    return posts.map(p => (
        <PostItem key={p.id} post={p} onDelete={onDelete} onUpdate={onUpdate} />
    ));
}

function PostItem({ post, onDelete, onUpdate }) {
    const [open, setOpen] = useState(false);

    const created = useMemo(() => new Date(post.createdAt).toLocaleString(), [post.createdAt]);
    const updated = useMemo(() => new Date(post.updatedAt).toLocaleString(), [post.updatedAt]);

    return (
        <article className="item fade-in">
            <div className="item-title">{post.title}</div>
            <div style={{ color: "#cfd3f7cc" }}>{post.content}</div>

            <div className="badges">
                <span className="badge">#{post.category}</span>
                {(post.tags || []).map((t, i) => (
                    <span key={i} className="badge">{t}</span>
                ))}
            </div>

            <div className="meta">Создан: {created} • Обновлён: {updated}</div>

            <div className="row-actions">
                <button className="btn secondary" onClick={() => setOpen(true)}>Редактировать</button>
                <button className="btn danger" onClick={() => onDelete(post.id)}>Удалить</button>
            </div>

            {open && (
                <Modal onClose={() => setOpen(false)} title="Редактировать пост">
                    <PostForm
                        compact
                        initial={post}
                        onSubmit={(payload) => { onUpdate(post.id, payload); setOpen(false); }}
                    />
                </Modal>
            )}
        </article>
    );
}

function Modal({ children, onClose, title }) {
    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                <header>
                    <strong>{title}</strong>
                    <button className="btn secondary" onClick={onClose}>Закрыть</button>
                </header>
                <main>{children}</main>
            </div>
        </div>
    );
}
