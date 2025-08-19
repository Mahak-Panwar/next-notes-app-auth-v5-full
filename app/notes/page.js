import NotesClient from "./ui";
import { auth } from "../../auth";

export default async function NotesPage() {
  const session = await auth();
  if (!session) {
    return <div className="card"><p>You must be logged in.</p></div>;
  }
  return <NotesClient />;
}
