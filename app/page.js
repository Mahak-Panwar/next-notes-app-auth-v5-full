import Link from "next/link";
import { auth } from "../auth";

export default async function Home() {
  const session = await auth();
  return (
    <main className="card">
      <h2>Welcome to Notes</h2>
      {session?.user ? (
        <p>Go to your <Link href="/notes">notes</Link>.</p>
      ) : (
        <p><Link href="/login">Log in</Link> or <Link href="/signup">create an account</Link> to start.</p>
      )}
    </main>
  );
}
