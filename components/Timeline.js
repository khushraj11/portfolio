export default function Timeline() {
  return (
    <section className="py-20 px-6 text-white">
      <h2 className="text-4xl font-bold text-center mb-16">
        Milestones & Growth 🚀
      </h2>

      <div className="relative max-w-3xl mx-auto">

        {/* LINE */}
        <div className="absolute left-4 top-0 w-1 h-full bg-gradient-to-b from-purple-500 to-blue-500"></div>

        {/* ITEM 1 */}
        <div className="mb-12 flex items-start">
          <div className="w-8 h-8 bg-blue-500 rounded-full border-4 border-black z-10"></div>
          <div className="ml-6 bg-white/5 backdrop-blur-md p-5 rounded-xl border border-gray-700 hover:scale-105 transition">
            <h3 className="text-xl font-semibold">Joined College</h3>
            <p className="text-sm text-blue-400">Aug 2025</p>
            <p className="mt-2 text-gray-300">
              Started B.Tech CSE journey and entered into the world of technology.
            </p>
          </div>
        </div>

        {/* ITEM 2 */}
        <div className="mb-12 flex items-start">
          <div className="w-8 h-8 bg-purple-500 rounded-full border-4 border-black z-10"></div>
          <div className="ml-6 bg-white/5 backdrop-blur-md p-5 rounded-xl border border-gray-700 hover:scale-105 transition">
            <h3 className="text-xl font-semibold">Programming Basics</h3>
            <p className="text-sm text-purple-400">2025</p>
            <p className="mt-2 text-gray-300">
              Learned Python, HTML, CSS, JavaScript and built small projects.
            </p>
          </div>
        </div>

        {/* ITEM 3 */}
        <div className="mb-12 flex items-start">
          <div className="w-8 h-8 bg-green-500 rounded-full border-4 border-black z-10"></div>
          <div className="ml-6 bg-white/5 backdrop-blur-md p-5 rounded-xl border border-gray-700 hover:scale-105 transition">
            <h3 className="text-xl font-semibold">Exploring Development</h3>
            <p className="text-sm text-green-400">2025 - 2026</p>
            <p className="mt-2 text-gray-300">
              Started working on real-world projects and learning full stack development.
            </p>
          </div>
        </div>

        {/* ITEM 4 */}
        <div className="flex items-start">
          <div className="w-8 h-8 bg-pink-500 rounded-full border-4 border-black z-10"></div>
          <div className="ml-6 bg-white/5 backdrop-blur-md p-5 rounded-xl border border-gray-700 hover:scale-105 transition">
            <h3 className="text-xl font-semibold">Improving Problem Solving</h3>
            <p className="text-sm text-pink-400">2026</p>
            <p className="mt-2 text-gray-300">
              Practicing DSA and improving logical thinking through coding challenges.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}