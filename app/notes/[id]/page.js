"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useRouter, useParams } from "next/navigation";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function NoteDetailPage() {
  const router = useRouter();
  const params = useParams();
  const { id } = params;
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [pinned, setPinned] = useState(false);
  const [archived, setArchived] = useState(false);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/notes/${id}`);
      const n = await res.json();
      if (res.ok) {
        setTitle(n.title || "");
        setContent(n.content || "");
        setCategory(n.category || "");
        setTags((n.tags || []).join(", "));
        setPinned(!!n.pinned);
        setArchived(!!n.archived);
      } else {
        alert(n?.error || "Not found");
        router.push("/notes");
      }
      setLoading(false);
    }
    if (id) load();
  }, [id]);

  async function save() {
    const payload = {
      title, content, category,
      tags: tags.split(",").map(s => s.trim()).filter(Boolean),
      pinned, archived
    };
    const res = await fetch(`/api/notes/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) alert("Failed to save");
  }

  async function remove() {
    if (!confirm("Delete this note?")) return;
    const res = await fetch(`/api/notes/${id}`, { method: "DELETE" });
    if (res.ok) router.push("/notes");
    else alert("Failed to delete");
  }

  if (loading) return <p>Loading...</p>;

  return (
    <main className="card">
      <div className="row" style={{ justifyContent: "space-between" }}>
        <h2>Edit Note</h2>
        <div className="row">
          <button className="button" onClick={save}>Save</button>
          <button className="button" onClick={remove}>Delete</button>
        </div>
      </div>
      <div className="row">
        <input className="input" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} required />
        <input className="input" placeholder="Category" value={category} onChange={e => setCategory(e.target.value)} />
        <label className="row" style={{ gap: 6 }}>
          <input type="checkbox" checked={pinned} onChange={e => setPinned(e.target.checked)} />
          Pin
        </label>
        <label className="row" style={{ gap: 6 }}>
          <input type="checkbox" checked={archived} onChange={e => setArchived(e.target.checked)} />
          Archive
        </label>
      </div>
      <div style={{ margin: "8px 0" }}>
        <ReactQuill theme="snow" value={content} onChange={setContent} />
      </div>
      <input className="input" placeholder="Tags (comma separated)" value={tags} onChange={e => setTags(e.target.value)} />
    </main>
  );
}
