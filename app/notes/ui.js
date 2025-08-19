"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

const emptyFilters = {
  q: "",
  tag: "",
  category: "",
  archived: false,
  pinned: false
};

export default function NotesClient() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState(emptyFilters);

  async function fetchNotes() {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.q) params.set("q", filters.q);
    if (filters.tag) params.set("tag", filters.tag);
    if (filters.category) params.set("category", filters.category);
    if (filters.archived) params.set("archived", "true");
    if (filters.pinned) params.set("pinned", "true");
    const res = await fetch("/api/notes?" + params.toString(), { cache: "no-store" });
    const data = await res.json();
    setNotes(Array.isArray(data) ? data : []);
    setLoading(false);
  }

  useEffect(() => { fetchNotes(); }, []);

  const allTags = useMemo(() => Array.from(new Set(notes.flatMap(n => n.tags || []))), [notes]);
  const allCategories = useMemo(() => Array.from(new Set((notes || []).map(n => n.category).filter(Boolean))), [notes]);

  return (
    <main>
      <div className="controls">
        <input className="input" placeholder="Search title/content..." value={filters.q} onChange={e => setFilters({ ...filters, q: e.target.value })} style={{ flex: 1, minWidth: 180 }} />
        <select className="select" value={filters.tag} onChange={e => setFilters({ ...filters, tag: e.target.value })}>
          <option value="">All tags</option>
          {allTags.map(t => <option key={t} value={t}>{t}</option>)}
        </select>
        <select className="select" value={filters.category} onChange={e => setFilters({ ...filters, category: e.target.value })}>
          <option value="">All categories</option>
          {allCategories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <label className="row" style={{ gap: 6 }}>
          <input type="checkbox" checked={filters.pinned} onChange={e => setFilters({ ...filters, pinned: e.target.checked })} />
          Pinned only
        </label>
        <label className="row" style={{ gap: 6 }}>
          <input type="checkbox" checked={filters.archived} onChange={e => setFilters({ ...filters, archived: e.target.checked })} />
          Show archived
        </label>
        <button className="button" onClick={fetchNotes}>Search</button>
        <Link className="button primary" href="/notes/new">+ New</Link>
      </div>

      {loading && <p>Loading...</p>}

      <section className="grid">
        {notes.map(n => (
          <article key={n._id} className="card" style={{ borderColor: n.pinned ? "#111827" : "#e5e7eb" }}>
            <div className="row" style={{ justifyContent: "space-between" }}>
              <h3 style={{ margin: 0 }}>
                <Link href={`/notes/${n._id}`}>{n.title}</Link>
              </h3>
              <div className="row" style={{ gap: 6 }}>
                <Link className="button" href={`/notes/${n._id}`}>Open</Link>
              </div>
            </div>
            <div dangerouslySetInnerHTML={{ __html: n.content }} style={{ marginTop: 6, maxHeight: 160, overflow: "hidden" }} />
            <div style={{ marginTop: 8 }}>
              {n.category && <span className="badge">{n.category}</span>}
              {(n.tags || []).map(t => <span key={t} className="badge">#{t}</span>)}
            </div>
            <div style={{ fontSize: 12, opacity: 0.6, marginTop: 6 }}>{new Date(n.updatedAt).toLocaleString()}</div>
          </article>
        ))}
      </section>
    </main>
  );
}
