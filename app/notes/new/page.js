"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useRouter } from "next/navigation";
import "react-quill/dist/quill.snow.css";

const ReactQuill = dynamic(() => import("react-quill"), { ssr: false });

export default function NewNotePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("");
  const [tags, setTags] = useState("");
  const [pinned, setPinned] = useState(false);
  const [archived, setArchived] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      title, content, category,
      tags: tags.split(",").map(s => s.trim()).filter(Boolean),
      pinned, archived
    };
    const res = await fetch("/api/notes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    if (res.ok) router.push("/notes");
    else alert("Failed to create note");
  }

  return (
    <main className="card">
      <h2>New Note</h2>
      <form onSubmit={handleSubmit}>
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
        <div style={{ marginTop: 8 }}>
          <button className="button primary" type="submit">Create</button>
        </div>
      </form>
    </main>
  );
}
