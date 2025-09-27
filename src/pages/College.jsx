 import React from "react";
import { GraduationCap, MapPin, Wallet, Rocket } from "lucide-react";

export default function College() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-[#3b0ca1] to-[#0d0128] text-white px-4">
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center">
        <span className="text-pink-400">AI-Powered</span>{" "}
        <span className="text-blue-400">College Search</span>
      </h1>
      <p className="mt-3 text-lg text-gray-300 text-center">
        A smarter way to find your dream college
      </p>

      {/* Center Icon */}
      <div className="mt-10 bg-gradient-to-r from-indigo-500 to-purple-600 p-8 rounded-full shadow-lg">
        <GraduationCap size={60} className="text-yellow-300" />
      </div>

      {/* Features */}
      <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="flex flex-col items-center">
          <div className="bg-[#1e1e3f] p-4 rounded-xl shadow-lg">
            <GraduationCap size={30} className="text-blue-400" />
          </div>
          <p className="mt-2 text-sm font-medium">Stream</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-[#1e1e3f] p-4 rounded-xl shadow-lg">
            <MapPin size={30} className="text-pink-400" />
          </div>
          <p className="mt-2 text-sm font-medium">Location Based</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-[#1e1e3f] p-4 rounded-xl shadow-lg">
            <Wallet size={30} className="text-yellow-400" />
          </div>
          <p className="mt-2 text-sm font-medium">Budget Friendly</p>
        </div>

        <div className="flex flex-col items-center">
          <div className="bg-[#1e1e3f] p-4 rounded-xl shadow-lg">
            <Rocket size={30} className="text-red-400" />
          </div>
          <p className="mt-2 text-sm font-medium">Career Goals</p>
        </div>
      </div>

      {/* Launch Info */}
      <p className="mt-12 text-gray-300">Launching in 15 days</p>
      <button className="mt-4 px-6 py-3 rounded-full bg-gradient-to-r from-blue-500 to-pink-500 text-white font-semibold shadow-lg hover:opacity-90 transition">
        Be the First to Try
      </button>

      {/* Footer */}
      <p className="mt-6 text-gray-400 text-sm">
        Find your path, shape your future.
      </p>
    </div>
  );
}
