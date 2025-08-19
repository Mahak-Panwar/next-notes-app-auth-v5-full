import { NextResponse } from "next/server";
import { auth } from "../../../auth";
import { connectToDB } from "../../../lib/db";
import Note from "../../../models/Note";

export async function GET(request) {
  const session = await auth({ req: request });
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  await connectToDB();
  const { searchParams } = new URL(request.url);
  const q = searchParams.get("q") || "";
  const tag = searchParams.get("tag") || "";
  const category = searchParams.get("category") || "";
  const archived = searchParams.get("archived");
  const pinned = searchParams.get("pinned");

  const filter = { userId: session.user.id };
  if (q) filter.$text = { $search: q };
  if (tag) filter.tags = tag;
  if (category) filter.category = category;
  if (archived === "true") filter.archived = true;
  if (pinned === "true") filter.pinned = true;

  const notes = await Note.find(filter).sort({ pinned: -1, updatedAt: -1 }).lean();
  return NextResponse.json(notes);
}

export async function POST(request) {
  const session = await auth({ req: request });
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectToDB();
  const body = await request.json();
  const payload = {
    userId: session.user.id,
    title: body.title,
    content: body.content || "",
    category: body.category || "",
    tags: Array.isArray(body.tags) ? body.tags : [],
    pinned: !!body.pinned,
    archived: !!body.archived
  };
  const created = await Note.create(payload);
  return NextResponse.json(created, { status: 201 });
}
