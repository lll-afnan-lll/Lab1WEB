import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — Personal Web" };

export default function AboutPage() {
  // สร้างตัวแปรเก็บ Class เพื่อความสะอาดของโค้ด
  const linkClass = "text-lg ml-11 block text-gray-700 transition-all duration-300 hover:translate-x-1 no-underline";

  return (
    <section className="container mx-auto px-6 py-10">
      <h1 className="gradient-text text-2xl tracking-wide hover:opacity-80 transition">
        📞 Contact
      </h1>

      <p className="text-gray-600 mb-8 text-lg">
        สามารถติดต่อได้ที่ช่องทางต่อไปนี้ 👇
      </p>

      <div className="card bg-white shadow-md rounded-xl p-8 border border-gray-200">
        <div className="space-y-8">

          {/* Facebook */}
          <div className="group">
            <h2 className="text-2xl font-semibold mb-2 flex items-center gap-3 text-blue-600">
              <span className="text-3xl">💙</span> Facebook
            </h2>
            <a 
              href="https://www.facebook.com/share/18FP3z1vJV/" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${linkClass} hover:text-blue-600 !no-underline`}
              style={{ textDecoration: 'none' }} // ย้ำอีกครั้งด้วย inline style
            >
              👤 A'Afnan Hayeeyeb
            </a>
          </div>

          {/* Instagram */}
          <div className="group">
            <h2 className="text-2xl font-semibold mb-2 flex items-center gap-3 text-pink-600">
              <span className="text-3xl">📸</span> Instagram
            </h2>
            <a 
              href="https://www.instagram.com/a_afnpn.n_" 
              target="_blank" 
              rel="noopener noreferrer"
              className={`${linkClass} hover:text-pink-600 !no-underline`}
              style={{ textDecoration: 'none' }}
            >
              ✨ a_afnpn._
            </a>
          </div>

          {/* Line */}
          <div className="group">
            <h2 className="text-2xl font-semibold mb-2 flex items-center gap-3 text-green-600">
              <span className="text-3xl">💬</span> Line
            </h2>
            <div className="text-lg ml-11 text-gray-700">
              🌿 VýAØko
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}