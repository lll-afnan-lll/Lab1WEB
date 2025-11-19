import type { Metadata } from "next";

export const metadata: Metadata = { title: "About — Personal Web" };

export default function AboutPage() {
  return (
    <section className="container mx-auto px-6 py-10">
      <h1 className="text-3xl font-bold mb-4 flex items-center gap-2">
        📞 Contact
      </h1>

      <p className="text-gray-600 mb-8 text-lg">
        สามารถติดต่อได้ที่ช่องทางต่อไปนี้ 👇
      </p>

      <div className="card bg-white shadow-md rounded-xl p-6 border border-gray-200">
        <div className="space-y-6">

          <div>
            <h2 className="text-2xl font-semibold mb-2 flex items-center gap-2">
              💙 Facebook
            </h2>
            <ul className="list-disc list-inside text-lg ml-4">
              <li>👤 A'Afnan Hayeeyeb</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2 flex items-center gap-2">
              📸 Instagram
            </h2>
            <ul className="list-disc list-inside text-lg ml-4">
              <li>✨ a_afnpn._</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-2 flex items-center gap-2">
              💬 Line
            </h2>
            <ul className="list-disc list-inside text-lg ml-4">
              <li>🌿 VýAØko</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
