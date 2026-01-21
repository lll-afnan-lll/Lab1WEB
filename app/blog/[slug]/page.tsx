
"use client";
import { useEffect, useState, use } from "react"; // เพิ่ม use
import Link from "next/link";

export default function ReadPost({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params); // แก้จุดที่ทำให้อ่านไม่ได้
  const slug = resolvedParams.slug;

  const [post, setPost] = useState<any>(null);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/posts?slug=${slug}`);
        if (res.ok) {
          const data = await res.json();
          setPost(data);
        }
      } finally {
        setLoading(false);
      }
    }
    if (slug) load();
  }, [slug]);

  if (loading) return <section className="container">Loading...</section>;


  // app/blog/[slug]/page.tsx

  return (
    <section className="container">
      <Link href="/blog" className="back-btn">← กลับไปหน้า Blog</Link>

      {/* เช็คก่อนว่า post มีค่าไหม ถ้าไม่มีให้โชว์ว่าไม่พบ หรือ Loading */}
      {!post ? (
        <div className="form-card">
          <h1>ไม่พบบทความ</h1>
          <p>กำลังค้นหาข้อมูลหรือบทความนี้ไม่มีอยู่จริง...</p>
        </div>
      ) : (
        <article className="form-card">
          {/* ใช้ post?.title (Optional Chaining) เพื่อความปลอดภัย */}
          <h1>{post?.title}</h1>

          <div className="muted" style={{ marginBottom: "1rem" }}>
            <span>📅 เขียนเมื่อ: {post?.date}</span>
            {post?.updatedAt && (
              <span style={{ marginLeft: "15px", color: "#e67e22" }}>
                📝 แก้ไขล่าสุดเมื่อ: {post.updatedAt}
              </span>
            )}
          </div>

          <hr />

          <div style={{ whiteSpace: "pre-wrap", lineHeight: "1.8" }}>
            {post?.content}
          </div>
        </article>
      )}
    </section>
  );
}