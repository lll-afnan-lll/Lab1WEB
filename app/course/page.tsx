import type { Metadata } from "next";

export const metadata: Metadata = { title: "Course — Personal Web" };

const modules = [
  { week: 1, topic: "Modern Web & Toolchain", status: "✅ Done" },
  { week: 2, topic: "Next.js App Router Basics", status: "🛠️ In Progress" },
  { week: 3, topic: "Styling: CSS/Tailwind", status: "⏭️ Up Next" },
];

export default function CoursePage() {
  return (
    <section className="container mx-auto px-6 py-10">
      <h1 className="gradient-text text-2xl tracking-wide hover:opacity-80 transition">
        📚 About the Course
      </h1>
      <p className="text-gray-700 text-lg mb-8">
        สรุปหัวข้อและแผนการเรียนรายสัปดาห์อย่างย่อ ✨
      </p>

      {/* กล่อง (card) ครอบตาราง */}
      <div className="card bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          🗓️ Weekly Plan
        </h2>

        {/* ตารางอยู่ในกล่อง */}
        <div className="overflow-x-auto">
          <table className="min-w-full border border-gray-300 rounded-lg text-center">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-2 text-lg">Week</th>
                <th className="border border-gray-300 px-4 py-2 text-lg">Topic</th>
                <th className="border border-gray-300 px-4 py-2 text-lg">Status</th>
              </tr>
            </thead>
            <tbody>
              {modules.map((m) => (
                <tr
                  key={m.week}
                  className="hover:bg-gray-50 transition-colors duration-200"
                >
                  <td className="border border-gray-300 px-4 py-2 font-semibold">
                    {m.week}
                  </td>
                  <td className="border border-gray-300 px-4 py-2">
                    {m.topic}
                  </td>
                  <td className="border border-gray-300 px-4 py-2 font-medium">
                    {m.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <small className="block mt-4 text-gray-500 text-center">
          **ให้นิสิตแก้ไข/เพิ่มรายละเอียดเองได้**
        </small>
      </div>
    </section>
  );
}
