"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const res = await fetch("/api/users/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    setLoading(false);
    if (res.ok) router.push("/login");
    else {
      const data = await res.json().catch(() => ({}));
      setError(data?.error || "Failed to sign up");
    }
  }

  return (
    <main className="card" style={{ maxWidth: 420, margin: "0 auto" }}>
      <h2>Sign up</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: 8 }}>
          <label>Email</label>
          <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
        </div>
        <div style={{ marginBottom: 8 }}>
          <label>Password</label>
          <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        {error && <p style={{ color: "crimson" }}>{error}</p>}
        <button className="button primary" type="submit" disabled={loading}>{loading ? "Creating..." : "Create account"}</button>
      </form>
      <p style={{ marginTop: 8 }}>Already have an account? <Link href="/login">Login</Link></p>
    </main>
  );
}
