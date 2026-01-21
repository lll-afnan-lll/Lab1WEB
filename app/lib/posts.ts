import fs from "fs";
import path from "path";

export type Post = {
  slug: string;
  title: string;
  excerpt?: string;
  content: string;
  date: string;
  tags?: string[];
  updatedAt?: string; // 👈 เวลาแก้ไขล่าสุด
};

const filePath = path.join(process.cwd(), "app/data/posts.json");

/* ===== helpers ===== */
function readPosts(): Post[] {
  if (!fs.existsSync(filePath)) return [];

  const raw = fs.readFileSync(filePath, "utf-8").trim();
  if (!raw) return [];

  return JSON.parse(raw);
}

function writePosts(posts: Post[]) {
  fs.writeFileSync(filePath, JSON.stringify(posts, null, 2));
}

/* ===== READ ===== */
export function getPosts(): Post[] {
  return readPosts();
}

export function getPostBySlug(slug: string): Post | undefined {
  return readPosts().find((p) => p.slug === slug);
}

/* ===== CREATE ===== */
export function addPost(post: Post) {
  const posts = readPosts();
  writePosts([post, ...posts]);
}

/* ===== UPDATE ===== */
export function updatePost(slug: string, data: Partial<Post>) {
  const posts = readPosts().map((p) =>
    p.slug === slug
      ? {
          ...p,
          ...data,
          slug: p.slug, // 🔒 ห้ามเปลี่ยน slug เดิม
          updatedAt: new Date().toISOString(),
        }
      : p
  );

  writePosts(posts);
}

/* ===== DELETE ===== */
export function deletePost(slug: string) {
  const posts = readPosts().filter((p) => p.slug !== slug);
  writePosts(posts);
}
