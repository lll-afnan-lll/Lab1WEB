import type { Metadata } from "next";

export const metadata: Metadata = { title: "Project — Personal Web" };

export default function AboutPage() {
  return (
    <section className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
        🚀 Project
      </h1>

      <p className="text-gray-700 text-lg leading-relaxed mb-8">
        โปรเจกต์ของฉันคือ <strong>ระบบทำนายสุขภาพ (Health Prediction System)</strong> 💡  
        ระบบนี้ช่วยในการ <strong>วิเคราะห์และทำนายสุขภาพของผู้ใช้งาน</strong>  
        พร้อมทั้งให้คำแนะนำเบื้องต้นเพื่อดูแลสุขภาพอย่างเหมาะสม ❤️
      </p>

      <div className="card bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <h2 className="text-2xl font-semibold mb-4 flex items-center gap-2">
          🧬 Health Prediction System
        </h2>
        <ul className="list-disc list-inside space-y-2 text-lg ml-2">
          <li>🔍 วิเคราะห์และทำนายโรคจากข้อมูลสุขภาพของผู้ใช้</li>
          <li>📊 แสดงผลการทำนายแบบเข้าใจง่าย</li>
          <li>💬 ให้คำแนะนำด้านสุขภาพเพื่อการปรับพฤติกรรม</li>
        </ul>
      </div>
    </section>
  );
}
