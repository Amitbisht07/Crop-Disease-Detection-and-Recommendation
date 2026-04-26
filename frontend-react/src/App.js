import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Import pages
import Home from "./components/Home";
import DiseaseClassifier from "./components/DiseaseClassifier";
import CropReco from "./components/CropReco";
import AnalyzeAll from "./components/AnalyzeAll";

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">

        {/* Navbar */}
        <nav className="flex justify-center space-x-10 py-4 bg-gray-900 shadow-lg">
          <Link
            to="/"
            className="text-lg font-semibold text-blue-400 hover:text-blue-300"
          >
            Home
          </Link>

          <Link
            to="/disease"
            className="text-lg font-semibold text-blue-400 hover:text-blue-300"
          >
            Disease
          </Link>

          <Link
            to="/recommend"
            className="text-lg font-semibold text-blue-400 hover:text-blue-300"
          >
            Crop Recommendation
          </Link>

          <Link
            to="/analyze"
            className="text-lg font-semibold text-blue-400 hover:text-blue-300"
          >
            Full Analysis
          </Link>
        </nav>

        {/* Page Routes */}
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/disease" element={<DiseaseClassifier />} />
            <Route path="/recommend" element={<CropReco />} />
            <Route path="/analyze" element={<AnalyzeAll />} />
          </Routes>
        </div>

      </div>
    </Router>
  );
}
