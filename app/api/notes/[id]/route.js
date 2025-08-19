import { NextResponse } from "next/server";
import { auth } from "../../../../auth";
import { connectToDB } from "../../../../lib/db";
import Note from "../../../../models/Note";
import mongoose from "mongoose";

export async function GET(request, { params }) {
  const session = await auth({ req: request });
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectToDB();
  const { id } = params;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  const note = await Note.findOne({ _id: id, userId: session.user.id }).lean();
  if (!note) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(note);
}

export async function PATCH(request, { params }) {
  const session = await auth({ req: request });
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectToDB();
  const { id } = params;
  const body = await request.json();
  const update = {};
  ["title","content","category","pinned","archived"].forEach(k => {
    if (body[k] !== undefined) update[k] = body[k];
  });
  if (Array.isArray(body.tags)) update.tags = body.tags;

  const note = await Note.findOneAndUpdate({ _id: id, userId: session.user.id }, update, { new: true });
  if (!note) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(note);
}

export async function DELETE(request, { params }) {
  const session = await auth({ req: request });
  if (!session?.user?.id) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await connectToDB();
  const { id } = params;
  const deleted = await Note.findOneAndDelete({ _id: id, userId: session.user.id });
  if (!deleted) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json({ ok: true });
}
