import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — Personal Web" };

export default function AboutPage() {
  return (
    <section className="container mx-auto px-6 py-10">
      <h1 className="gradient-text text-2xl tracking-wide hover:opacity-80 transition">
        👋 About Me
      </h1>

      <p className="text-gray-700 text-lg leading-relaxed mb-8">
        สวัสดีครับ/ค่ะ ฉันคือ <strong>อัฟนาน หะยีเหย็บ</strong> 🎓  
        นักศึกษาวิชา <strong>Advanced Web Development</strong> ที่หลงใหลในการสร้างเว็บไซต์ที่ทั้งสวยและใช้งานได้จริง  
        สนใจด้าน <strong>Frontend</strong> และ <strong>Full-stack Development</strong> 🌐  
        ชอบทดลองเทคโนโลยีใหม่ ๆ และพัฒนา Web App ที่ตอบโจทย์ผู้ใช้งาน 💡
      </p>

      <div className="card bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          🧠 Skills
        </h2>
        <ul className="list-disc list-inside space-y-2 text-lg ml-2">
          <li>💻 HTML / CSS / JavaScript / TypeScript</li>
          <li>⚛️ React / Next.js</li>
          <li>🧩 Git & GitHub</li>
        </ul>
      </div>
    </section>
  );
}
