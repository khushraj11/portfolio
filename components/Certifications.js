export default function Certifications() {
  return (
    <section className="py-20 px-6 text-white">
      <h2 className="text-4xl font-bold text-center mb-12">
        Certifications & Achievements 🏆
      </h2>

      <div className="max-w-3xl mx-auto">

        <div className="bg-white/10 backdrop-blur-lg p-6 rounded-xl border border-gray-700 hover:scale-105 transition flex justify-between items-center">

          <div>
            <h3 className="text-xl font-semibold">
              Web Development
            </h3>
            <p className="text-gray-400">IIT Delhi</p>
            <p className="text-gray-300 mt-1">Year: 2026</p>
          </div>

          <button className="border px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
            View
          </button>

        </div>

      </div>
    </section>
  );
}