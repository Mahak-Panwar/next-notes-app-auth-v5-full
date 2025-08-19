"use client";

import { useState } from "react";
import { signIn } from "next-auth/react"; 
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    const res = await signIn("credentials", { redirect: false, email, password });
    // signIn returns an object when redirect: false in this setup
    if (res?.ok) router.push("/notes");
    else setError("Invalid email or password");
  }

  return (
    <main className="card" style={{ maxWidth: 420, margin: "0 auto" }}>
      <h2>Login</h2>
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
        <button className="button primary" type="submit">Login</button>
      </form>
      <p style={{ marginTop: 8 }}>No account? <Link href="/signup">Sign up</Link></p>
    </main>
  );
}
