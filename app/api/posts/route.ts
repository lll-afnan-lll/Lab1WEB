export const runtime = "nodejs";

import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "app/data/posts.json");

/* ===== GET ===== */
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  if (!fs.existsSync(filePath)) {
    return NextResponse.json([]);
  }

  const posts = JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]");

  if (slug) {
    const post = posts.find((p: any) => p.slug === slug);
    return NextResponse.json(post ?? null);
  }

  return NextResponse.json(posts);
}

/* ===== POST ===== */
export async function POST(req: Request) {
  const body = await req.json();

  const posts = fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]")
    : [];

  const newPost = {
    ...body,
    date: body.date || new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  posts.unshift(newPost);

  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));

  return NextResponse.json({ success: true });
}

/* ===== PUT (แก้ไข) ===== */
export async function PUT(req: Request) {
  const body = await req.json();

  if (!body.slug) {
    return NextResponse.json(
      { error: "slug is required" },
      { status: 400 }
    );
  }

  const posts = fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]")
    : [];

  const index = posts.findIndex((p: any) => p.slug === body.slug);

  if (index === -1) {
    return NextResponse.json(
      { error: "Post not found" },
      { status: 404 }
    );
  }

  posts[index] = {
    ...posts[index],
    ...body,
    updatedAt: new Date().toISOString(),
  };

  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));

  return NextResponse.json({ success: true });
}

/* ===== DELETE (ลบได้แน่นอน) ===== */
export async function DELETE(req: Request) {
  const { slug } = await req.json();

  if (!slug) {
    return NextResponse.json(
      { error: "slug is required" },
      { status: 400 }
    );
  }

  const posts = fs.existsSync(filePath)
    ? JSON.parse(fs.readFileSync(filePath, "utf-8") || "[]")
    : [];

  const filtered = posts.filter((p: any) => p.slug !== slug);

  fs.writeFileSync(filePath, JSON.stringify(filtered, null, 2));

  return NextResponse.json({ success: true });
}
