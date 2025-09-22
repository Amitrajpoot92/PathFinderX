 import { GraduationCap } from "lucide-react";

const College = () => {
  return (
    <div
      className="min-h-screen bg-[#0a0215] text-gray-200 px-6 py-16"
      style={{ fontFamily: "Orbitron, sans-serif" }}
    >
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 bg-clip-text text-transparent">
          AI College Finder
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Find the best colleges based on your preferences.state wise ,by city, univercity, college, by streme, intrest Our AI-powered model
          will soon help you search and explore colleges tailored to your goals.
        </p>
      </div>

      {/* AI College Search Section */}
      <div className="max-w-5xl mx-auto bg-[#1a103d] p-8 rounded-xl shadow-lg text-center">
        <div className="flex justify-center mb-4">
          <GraduationCap size={48} className="text-indigo-400" />
        </div>
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-indigo-500 to-pink-500 bg-clip-text text-transparent">
          AI-Powered College Search
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto mb-6">
          Search colleges according to your stream, location, budget, and career
          goals. Stay tuned — this feature is launching soon!
        </p>
        <button className="bg-gradient-to-r from-indigo-500 to-pink-500 text-white px-6 py-3 rounded-full font-semibold transition-transform duration-300 hover:scale-105">
          Coming Soon
        </button>
      </div>
    </div>
  );
};

export default College;
