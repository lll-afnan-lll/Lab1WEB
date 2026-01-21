export type ExternalItem = {
  id: string;
  title: string;
  subtitle?: string;
  url?: string;
  image?: string;
};

export async function fetchExternal(
  source: "products" | "news",
  q?: string
): Promise<ExternalItem[]> {
  
  // --- 🛒 กรณีดึงข้อมูล Products ---
  if (source === "products") {
    const res = await fetch("https://fakestoreapi.com/products", { 
      cache: "no-store" 
    });
    const items = await res.json();

    let filtered = items;
    if (q) {
      const query = q.toLowerCase();
      // กรองเฉพาะที่มีตัวอักษรตรงกัน
      filtered = items.filter((p: any) => 
        p.title.toLowerCase().includes(query) || p.category.toLowerCase().includes(query)
      );

      // จัดลำดับ: ใครขึ้นต้นด้วย q ให้ขึ้นก่อน
      filtered.sort((a: any, b: any) => {
        const aTitle = a.title.toLowerCase();
        const bTitle = b.title.toLowerCase();
        const aStarts = aTitle.startsWith(query) ? 1 : 0;
        const bStarts = bTitle.startsWith(query) ? 1 : 0;
        if (aStarts !== bStarts) return bStarts - aStarts;
        return aTitle.indexOf(query) - bTitle.indexOf(query);
      });
    }

    return filtered.slice(0, 6).map((p: any) => ({
      id: String(p.id),
      title: p.title,
      subtitle: `$${p.price} • ${p.category}`,
      url: p.image,
      image: p.image
    }));
  }

  // --- 🌐 กรณีดึงข้อมูล News (Hacker News) ---
  const url = new URL("https://hn.algolia.com/api/v1/search");
  url.searchParams.set("tags", "story");
  // ดึงมาเผื่อ 30 อันเพื่อมา Sort หาอันที่ "ขึ้นต้นด้วยตัวอักษรนั้น" จริงๆ
  url.searchParams.set("hitsPerPage", q ? "30" : "6"); 
  
  if (q) url.searchParams.set("query", q);

  const res = await fetch(url.toString(), { cache: "no-store" });
  const data = await res.json();
  let hits = data.hits || [];

  if (q) {
    const query = q.toLowerCase();
    // จัดลำดับข่าว: ใครขึ้นต้นด้วยตัวอักษรที่พิมพ์ ให้ดีดมาหน้าสุด
    hits.sort((a: any, b: any) => {
      const aTitle = (a.title || "").toLowerCase();
      const bTitle = (b.title || "").toLowerCase();

      const aStarts = aTitle.startsWith(query) ? 1 : 0;
      const bStarts = bTitle.startsWith(query) ? 1 : 0;
      
      if (aStarts !== bStarts) return bStarts - aStarts;
      
      const aPos = aTitle.indexOf(query);
      const bPos = bTitle.indexOf(query);
      if (aPos !== bPos && aPos !== -1 && bPos !== -1) return aPos - bPos;
      
      return (b.points || 0) - (a.points || 0);
    });
  }

  return hits.slice(0, 6).map((h: any) => ({
    id: String(h.objectID),
    title: h.title,
    subtitle: `${h.points ?? 0} points • by ${h.author}`,
    url: h.url || `https://news.ycombinator.com/item?id=${h.objectID}`
  }));
}