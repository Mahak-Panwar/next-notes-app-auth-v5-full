import { NextResponse } from "next/server";
import { connectToDB } from "../../../../lib/db";
import User from "../../../../models/User";
import { hash } from "bcryptjs";

export async function POST(request) {
  const body = await request.json();
  const { email, password } = body || {};
  if (!email || !password) return NextResponse.json({ error: "Email and password required" }, { status: 400 });
  await connectToDB();
  const exists = await User.findOne({ email });
  if (exists) return NextResponse.json({ error: "Email already used" }, { status: 409 });
  const hashed = await hash(password, 10);
  const user = await User.create({ email, password: hashed });
  return NextResponse.json({ id: user._id, email: user.email }, { status: 201 });
}
