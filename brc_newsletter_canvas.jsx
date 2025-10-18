export default function BrownResearchClubCanvas() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-blue-100 via-rose-50 to-amber-100 py-16 px-6">
      {/* Decorative Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Soft scientific motif shapes */}
        <svg
          className="absolute top-10 left-10 w-64 h-64 opacity-20"
          viewBox="0 0 100 100"
          xmlns="http://www.w3.org/2000/svg"
        >
          <circle cx="50" cy="50" r="45" stroke="#6D28D9" strokeWidth="4" fill="none" />
          <path d="M50 10 L60 80 L40 80 Z" fill="#A78BFA" opacity="0.5" />
        </svg>

        <svg
          className="absolute bottom-10 right-10 w-72 h-72 opacity-30"
          viewBox="0 0 200 200"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            fill="#FBBF24"
            d="M45.4,-63.2C58.8,-56.2,70.2,-46,77.6,-32.7C84.9,-19.3,88.2,-2.9,85.5,13.2C82.8,29.3,74.2,45,62.1,56.8C50,68.6,34.5,76.6,18,80.7C1.5,84.9,-15.9,85.2,-30.8,79.3C-45.6,73.4,-57.8,61.3,-65.8,47.2C-73.8,33,-77.5,16.5,-77.8,0.2C-78.1,-16,-75,-32.1,-67.5,-46.2C-60,-60.3,-48,-72.4,-33.2,-79.3C-18.4,-86.2,-0.9,-87.8,13.3,-83.6C27.4,-79.4,37.9,-69.5,45.4,-63.2Z"
            transform="translate(100 100)"
          />
        </svg>

        {/* Beaker Illustration */}
        <svg
          className="absolute top-1/2 left-[-2rem] w-40 h-40 opacity-25"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 64 64"
          fill="none"
          stroke="#0EA5E9"
          strokeWidth="2"
        >
          <path d="M20 4v20l-8 24a10 10 0 0 0 10 12h20a10 10 0 0 0 10-12l-8-24V4H20z" />
          <path d="M24 12h16M20 24h24M22 32h20" />
        </svg>

        {/* Molecular dots */}
        <div className="absolute top-0 left-1/3 grid grid-cols-8 gap-3 opacity-10">
          {[...Array(64)].map((_, i) => (
            <div key={i} className="w-2 h-2 bg-indigo-400 rounded-full"></div>
          ))}
        </div>
      </div>

      {/* Main Fancy Card */}
      <div className="relative bg-gradient-to-br from-blue-50/80 via-amber-50/70 to-pink-50/70 backdrop-blur-xl shadow-2xl rounded-3xl max-w-6xl w-full p-10 border border-indigo-100">
        <h1 className="text-5xl font-extrabold text-center mb-3 text-indigo-900 tracking-wide drop-shadow-sm">
          BROWN RESEARCH CLUB
        </h1>
        <p className="text-center text-gray-700 mb-10 text-lg font-medium tracking-widest uppercase">
          MONTH / SEMESTER
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Section 1 */}
          <div className="bg-blue-100/80 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-bold text-blue-900 mb-3">EVENT 1 TITLE</h2>
            <p className="text-gray-700 leading-relaxed">
              Placeholder text for the first event details.
            </p>
          </div>

          {/* Section 2 */}
          <div className="bg-green-100/80 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-bold text-green-900 mb-3">EVENT 2 TITLE</h2>
            <p className="text-gray-700 leading-relaxed">
              Placeholder text for the second event details.
            </p>
          </div>

          {/* Section 3 */}
          <div className="bg-amber-100/80 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-bold text-amber-900 mb-3">EVENT 3 TITLE</h2>
            <p className="text-gray-700 leading-relaxed">
              Placeholder text for the third event details.
            </p>
          </div>

          {/* Section 4 */}
          <div className="bg-rose-100/80 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-bold text-rose-900 mb-3">EVENT 4 TITLE</h2>
            <p className="text-gray-700 leading-relaxed">
              Placeholder text for the fourth event details.
            </p>
          </div>

          {/* Section 5 */}
          <div className="bg-indigo-100/80 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-bold text-indigo-900 mb-3">EVENT 5 TITLE</h2>
            <p className="text-gray-700 leading-relaxed">
              Placeholder text for the fifth event details.
            </p>
          </div>

          {/* Section 6 */}
          <div className="bg-emerald-100/80 p-6 rounded-2xl shadow-lg hover:-translate-y-1 hover:shadow-2xl transition-all">
            <h2 className="text-2xl font-bold text-emerald-900 mb-3">EVENT 6 TITLE</h2>
            <p className="text-gray-700 leading-relaxed">
              Placeholder text for the sixth event details.
            </p>
          </div>
        </div>

        {/* Creative Footer */}
        <div className="mt-14 flex flex-col items-center space-y-3">
          <div className="w-32 h-1 bg-gradient-to-r from-indigo-400 via-pink-400 to-orange-400 rounded-full animate-pulse" />
          <p className="text-gray-700 text-lg font-medium italic">
            Follow us on Instagram <span className="text-indigo-700 font-semibold">@brownresearchclub</span>
          </p>
        </div>
      </div>
    </div>
  );
}
