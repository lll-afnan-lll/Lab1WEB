"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import Link from "next/link";

export default function NewPostPage() {
    const router = useRouter();

    const [form, setForm] = useState({
        slug: "",
        title: "",
        excerpt: "",
        content: "",
        date: new Date().toISOString().slice(0, 10),
        tags: "",
    });

    async function submit() {
        await fetch("/api/posts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                ...form,
                tags: form.tags.split(",").map((t) => t.trim()),
            }),
        });

        router.push("/blog");
    }

    return (
        <section className="container">
            {/* Back button */}
            <Link href="/blog" className="back-btn">
                ← กลับไปหน้า Blog
            </Link>

            <article className="form-card">
                <h1>📝 สร้างบทความใหม่</h1>

                <div className="form-group">
                    <label>Slug</label>
                    <input
                        value={form.slug}
                        onChange={(e) =>
                            setForm({ ...form, slug: e.target.value })
                        }
                        placeholder="hello-nextjs"
                    />
                </div>

                <div className="form-group">
                    <label>Title</label>
                    <input
                        value={form.title}
                        onChange={(e) =>
                            setForm({ ...form, title: e.target.value })
                        }
                        placeholder="Hello Next.js!"
                    />
                </div>

                <div className="form-group">
                    <label>Excerpt</label>
                    <input
                        value={form.excerpt}
                        onChange={(e) =>
                            setForm({ ...form, excerpt: e.target.value })
                        }
                        placeholder="สรุปสั้น ๆ ของบทความ"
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
                        placeholder="เขียนเนื้อหาบทความที่นี่..."
                    />
                </div>

                <div className="form-row">
                    <div className="form-group">
                        <label>Date</label>
                        <input
                            type="date"
                            value={form.date}
                            onChange={(e) =>
                                setForm({ ...form, date: e.target.value })
                            }
                        />
                    </div>


                    <div className="form-group">
                        <label>Tags</label>
                        <input
                            value={form.tags}
                            onChange={(e) =>
                                setForm({ ...form, tags: e.target.value })
                            }
                            placeholder="nextjs, react"
                        />
                    </div>
                </div>

                <div className="actions">
                    <button onClick={submit}>💾 บันทึกบทความ</button>
                </div>
            </article>
        </section>
    );
}
