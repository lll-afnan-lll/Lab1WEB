"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();

  const [form, setForm] = useState({
    slug: "",
    title: "",
    excerpt: "",
    content: "",
    date: "",
    tags: "",
    updatedAt: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/posts?slug=${slug}`, {
        cache: "no-store",
      });
      const data = await res.json();

      if (!data) {
        alert("ไม่พบบทความ");
        router.push("/blog");
        return;
      }

      setForm({
        slug: data.slug || "",
        title: data.title || "",
        excerpt: data.excerpt || "",
        content: data.content || "",
        date: data.date || "",
        tags: data.tags ? data.tags.join(",") : "",
        updatedAt: data.updatedAt || "",
      });

      setLoading(false);
    }
    load();
  }, [slug, router]);

  async function submit(e: any) {
    e.preventDefault();

    const res = await fetch("/api/posts", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        slug,
        updatedAt: new Date().toISOString(),
        tags: form.tags.split(",").map((t) => t.trim()),
      }),
    });

    if (res.ok) {
      router.refresh();
      router.push("/blog");
    }
  }

  if (loading) return <p className="container">Loading...</p>;

  return (
    <section className="container">
      <Link href="/blog" className="back-btn">
        ← กลับไปหน้า Blog
      </Link>

      <article className="form-card">
        <h1>✏️ แก้ไขบทความ</h1>

        {form.updatedAt && (
          <p className="muted">
            📝 แก้ไขล่าสุดเมื่อ{" "}
            {new Date(form.updatedAt).toLocaleString("th-TH")}
          </p>
        )}

        <form onSubmit={submit}>
          <div className="form-group">
            <label>Slug (แก้ไขไม่ได้)</label>
            <input value={form.slug} disabled />
          </div>

          <div className="form-group">
            <label>Title</label>
            <input
              value={form.title}
              onChange={(e) =>
                setForm({ ...form, title: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>Excerpt</label>
            <input
              value={form.excerpt}
              onChange={(e) =>
                setForm({ ...form, excerpt: e.target.value })
              }
            />
          </div>

          <div className="form-group">
            <label>Content</label>
            <textarea
              rows={8}
              value={form.content}
              onChange={(e) =>
                setForm({ ...form, content: e.target.value })
              }
            />
          </div>

          <button className="btn">💾 บันทึกการแก้ไข</button>
        </form>
      </article>
    </section>
  );
}
