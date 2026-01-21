"use client";

import { signIn } from "next-auth/react";
import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const router = useRouter();
  const sp = useSearchParams();
  const callbackUrl = sp.get("callbackUrl") || "/dashboard";

  const [form, setForm] = useState({
    username: "demo",
    password: "1234",
  });
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await signIn("credentials", {
      redirect: false,
      username: form.username,
      password: form.password,
      callbackUrl,
    });

    if (!res?.ok) {
      setError("Invalid username / password");
      return;
    }

    router.push(callbackUrl);
  }

  return (
    <section className="container">
      {/* Back button */}
      <Link href="/" className="back-btn">
        ← กลับหน้าแรก
      </Link>

      <article className="form-card">
        <h1>🔐 เข้าสู่ระบบ</h1>

        <form onSubmit={onSubmit}>
          <div className="form-group">
            <label>Username</label>
            <input
              value={form.username}
              onChange={(e) =>
                setForm({ ...form, username: e.target.value })
              }
              placeholder="demo"
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={form.password}
              onChange={(e) =>
                setForm({ ...form, password: e.target.value })
              }
              placeholder="••••••••"
            />
          </div>

          {error && <p className="error">{error}</p>}

          <div className="actions">
            <button type="submit">🔓 เข้าสู่ระบบ</button>
          </div>
        </form>

        <p className="muted">
          Demo user: <b>demo</b> / <b>1234</b><br />
          Admin: <b>admin</b> / <b>admin123</b>
        </p>
      </article>
    </section>
  );
}
