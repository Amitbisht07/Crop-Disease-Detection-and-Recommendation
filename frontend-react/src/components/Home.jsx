// frontend-react/src/components/Home.jsx
import React from "react";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#0b1424] text-white">
      {/* Top heading */}
      <div className="text-center pt-16 pb-8">
        <h1 className="text-4xl sm:text-5xl font-extrabold mb-3 text-green-300">
          Crop Disease & Recommendation System
        </h1>
        <p className="text-gray-300 text-lg max-w-3xl mx-auto px-4">
          Detect plant diseases from leaf images, get soil-based crop recommendations,
          and run a full integrated analysis — all in one easy interface for farmers.
        </p>
      </div>

      {/* Hero image */}
      <div className="flex justify-center px-4">
        <div className="w-full max-w-5xl rounded-xl overflow-hidden shadow-2xl">
          <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?q=80&w=1600&auto=format&fit=crop&ixlib=rb-4.0.3&s=3e6a0b6b5a1d7c6f3c2a2a6a7c1f9b2f"
            alt="Farming hero"
            className="w-full object-cover h-72 sm:h-96"
          />
        </div>
      </div>

      {/* Quick features */}
      <div className="max-w-4xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 px-4">
        <div className="bg-[#071225] p-5 rounded-lg shadow-md">
          <h3 className="text-green-300 font-semibold mb-2">Disease Detection</h3>
          <p className="text-gray-300 text-sm">Upload a leaf photo and get fast AI-based diagnosis.</p>
        </div>
        <div className="bg-[#071225] p-5 rounded-lg shadow-md">
          <h3 className="text-green-300 font-semibold mb-2">Crop Recommendation</h3>
          <p className="text-gray-300 text-sm">Enter N,P,K, pH, weather data and get top crops to grow.</p>
        </div>
        <div className="bg-[#071225] p-5 rounded-lg shadow-md">
          <h3 className="text-green-300 font-semibold mb-2">Full Analysis</h3>
          <p className="text-gray-300 text-sm">Disease + soil → single consolidated report with suggestions.</p>
        </div>
      </div>

      {/* About / CTA */}
      <div className="max-w-3xl mx-auto mt-10 bg-[#0e2030] p-6 rounded-xl shadow-lg text-center px-6">
        <h2 className="text-xl font-semibold text-green-300 mb-3">Why this matters</h2>
        <p className="text-gray-300 leading-relaxed">
          Small decisions — like choosing the right crop variety — change farmer income. This project helps
          make those decisions faster and data-driven.
        </p>
      </div>

      {/* Footer */}
      <footer className="mt-14 py-8 bg-[#071025] border-t border-gray-800">
        <div className="text-center">
          <img src="/logo.png" alt="Graphic Era" className="w-20 mx-auto mb-3" />
          <p className="text-green-300 font-semibold">Agro Corps</p>
          <p className="text-gray-300 mt-2">
            Developed by Rishabh Negi (Leader), Ankit Bisht, Shriyansh Bisht
          </p>
          <p className="text-gray-400 text-sm mt-1">Graphic Era (Deemed to be University)</p>
          <p className="text-gray-600 text-xs mt-4">© {new Date().getFullYear()} Agro Corps</p>
        </div>
      </footer>
    </div>
  );
}
