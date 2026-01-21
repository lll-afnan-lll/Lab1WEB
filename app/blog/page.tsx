"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";

function BlogContent() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const source = searchParams.get("source") === "news" ? "news" : "products";
  const q = searchParams.get("q") || "";

  const [internalPosts, setInternalPosts] = useState<any[]>([]);
  const [externalData, setExternalData] = useState<{ external: any[], error?: string }>({ external: [] });
  const [loading, setLoading] = useState(false);

  async function loadInternal() {
    const res = await fetch("/api/posts", { cache: "no-store" });
    if (res.ok) setInternalPosts(await res.json());
  }

  async function loadExternal(query: string) {
    setLoading(true);
    try {
      const res = await fetch(`/api/aggregate?source=${source}&q=${encodeURIComponent(query)}`, {
        cache: "no-store"
      });
      if (res.ok) setExternalData(await res.json());
    } catch (err) {
      console.error("External fetch error:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInternal();
    loadExternal(q);
  }, [source, q]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const params = new URLSearchParams(searchParams);
    params.set("q", value);
    router.replace(`/blog?${params.toString()}`, { scroll: false });
  };

  async function handleDelete(slug: string) {
    if (!confirm("ยืนยันการลบโพสต์?")) return;
    await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    });
    loadInternal();
  }

  return (
    <section className="container">
      <div className="row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
        <h1 className="gradient-text" style={{ fontSize: '2.5rem', margin: 0 }}>
          Blog Aggregator
        </h1>
        <Link href="/blog/new" className="btn" style={{
          background: 'linear-gradient(to right, #2563eb, #06b6d4)',
          color: 'white',
          border: 'none',
          padding: '10px 24px',
          borderRadius: '50px',
          fontWeight: 'bold',
          textDecoration: 'none',
          boxShadow: '0 4px 15px rgba(37, 99, 235, 0.3)'
        }}>
          + New Post
        </Link>
      </div>

      <h2 style={{ marginBottom: '16px', opacity: 0.8 }}>My Posts</h2>
      <div className="grid">
        {internalPosts.map((p: any) => (
          <article
            key={p.slug}
            className="card group transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(59,130,246,0.3)] border border-transparent hover:border-blue-500/30 overflow-hidden"
            style={{ background: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(10px)', display: 'flex', flexDirection: 'column', padding: '24px' }}
          >
            <h3 className="group-hover:text-blue-400 transition-colors" style={{ marginBottom: '8px' }}>{p.title}</h3>

            {/* --- ส่วน วันที่ และ Tags (แก้ไขชื่อตัวแปรให้ตรงกับไฟล์ new/page.tsx) --- */}
            <div style={{ display: 'flex', gap: '10px', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '4px' }}>
                📅 {p.date || '11 Jan 2026'}
              </span>
              
              {/* เปลี่ยนจาก p.tag เป็น p.tags และวนลูปแสดงผล */}
              {p.tags && Array.isArray(p.tags) && p.tags.map((tag: string, index: number) => (
                <span key={index} style={{
                  fontSize: '0.7rem',
                  background: 'rgba(59,130,246,0.15)',
                  color: '#60a5fa',
                  padding: '2px 10px',
                  borderRadius: '50px',
                  border: '1px solid rgba(59,130,246,0.2)',
                  fontWeight: '600'
                }}>
                  #{tag}
                </span>
              ))}
            </div>

            <p className="muted" style={{ fontSize: '0.9rem', flexGrow: 1, marginBottom: '20px' }}>{p.excerpt}</p>

            <div className="row" style={{ marginTop: 'auto', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', gap: '10px' }}>
              <Link href={`/blog/${p.slug}`} className="btn ghost hover:bg-white/10" style={{ fontSize: '0.85rem' }}>Read →</Link>
              <Link href={`/blog/edit/${p.slug}`} className="btn ghost hover:bg-white/10" style={{ fontSize: '0.85rem' }}>Edit</Link>
              <button onClick={() => handleDelete(p.slug)} className="btn danger" style={{ marginLeft: 'auto', opacity: 0.6, fontSize: '0.85rem' }}>Delete</button>
            </div>
          </article>
        ))}
      </div>

      {/* --- ส่วนที่ 2: External Section --- */}
      <div className="row" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '48px', marginBottom: '12px' }}>
        <h2 style={{ margin: 0 }}>
          {source === "news" ? "🌐 External News" : "🛒 External Products"}
          {loading && <span style={{ fontSize: '14px', marginLeft: '10px', opacity: 0.5 }} className="animate-pulse">กำลังค้นหา...</span>}
        </h2>
        <div className="row" style={{ display: 'flex', gap: '8px' }}>
          <Link className={`btn ${source === 'products' ? 'active' : 'ghost'}`}
            href={`/blog?source=products&q=${encodeURIComponent(q)}`}>Products</Link>
          <Link className={`btn ${source === 'news' ? 'active' : 'ghost'}`}
            href={`/blog?source=news&q=${encodeURIComponent(q)}`}>News</Link>
        </div>
      </div>

      <form onSubmit={(e) => e.preventDefault()} style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
        <input value={q} onChange={handleInputChange} placeholder={`Search ${source}...`}
          style={{ flex: 1, padding: '14px 20px', borderRadius: '15px', border: '1px solid rgba(255,255,255,0.1)', background: 'rgba(255,255,255,0.05)', color: 'inherit', outline: 'none', fontSize: '16px' }}
        />
        <button type="submit" className="btn" style={{ background: 'linear-gradient(45deg, #3b82f6, #8b5cf6)', color: 'white', border: 'none', padding: '0 30px', cursor: 'pointer', borderRadius: '15px', fontWeight: 'bold', boxShadow: '0 4px 15px rgba(59, 130, 246, 0.4)' }}>
          Search
        </button>
      </form>

      <div className="grid">
        {externalData.external.map((x: any) => (
          <article key={x.id} className="card group transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(139,92,246,0.2)]" style={{ display: 'flex', flexDirection: 'column', background: 'rgba(255,255,255,0.03)' }}>
            {x.image && (
              <div style={{ overflow: 'hidden', borderRadius: '8px', marginBottom: '12px' }}>
                <img src={x.image} alt="" className="group-hover:scale-110 transition-transform duration-500" style={{ width: "100%", height: 160, objectFit: "contain", background: '#f8fafc' }} />
              </div>
            )}
            <h3 className="group-hover:text-purple-400 transition-colors">{x.title}</h3>
            {x.subtitle && <p className="muted"><small>{x.subtitle}</small></p>}
            <div style={{ marginTop: 'auto', paddingTop: '16px' }}>
              {x.url && (
                <a className="btn" href={x.url} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '10px 20px', fontSize: '0.9rem', background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '50px', textDecoration: 'none', color: 'inherit' }}>
                  Open <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" y1="14" x2="21" y2="3" /></svg>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default function BlogPage() {
  return (
    <Suspense fallback={<div className="container">กำลังโหลด...</div>}>
      <BlogContent />
    </Suspense>
  );
}