import Link from "next/link";
import "./globals.css";
import { auth, signOut } from "../auth";

export const metadata = {
  title: "Notes",
  description: "Notes app with auth + MongoDB"
};

export default async function RootLayout({ children }) {
  const session = await auth();

  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell" }}>
        <div style={{ maxWidth: 960, margin: "0 auto", padding: 24 }}>
          <header style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, marginBottom: 16 }}>
            <nav style={{ display: "flex", gap: 12, alignItems: "center" }}>
              <Link href="/" style={{ fontWeight: 700 }}>🗒️ Notes</Link>
              {session?.user && (
                <>
                  <Link href="/notes">All Notes</Link>
                  <Link href="/notes/new">New</Link>
                </>
              )}
            </nav>
            <div>
              {session?.user ? (
                <form action="/api/auth/signout" method="post">
                  <button className="button">Logout</button>
                </form>
              ) : (
                <div style={{ display: "flex", gap: 8 }}>
                  <Link className="button" href="/login">Login</Link>
                  <Link className="button" href="/signup">Sign up</Link>
                </div>
              )}
            </div>
          </header>
          {children}
          <footer style={{ marginTop: 40, fontSize: 12, opacity: 0.6 }}>
            Built with Next.js App Router + NextAuth v5 + MongoDB
          </footer>
        </div>
      </body>
    </html>
  );
}
