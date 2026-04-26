import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";

export default function AnalyzeAll() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [form, setForm] = useState({
    N: "",
    P: "",
    K: "",
    pH: "",
    temperature: "",
    humidity: "",
    rainfall: "",
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);

  function update(k, v) {
    setForm({ ...form, [k]: v });
  }

  async function submit() {
    if (!file) return alert("Select an image first");

    const fd = new FormData();
    fd.append("image", file);
    for (let k in form) fd.append(k, form[k]);

    try {
      setLoading(true);
      const res = await fetch("http://127.0.0.1:8000/analyze", {
        method: "POST",
        body: fd,
      });
      const out = await res.json();
      console.log("Backend output:", out);
      setResult(out);
    } catch (e) {
      console.error(e);
      alert("Error connecting to backend");
    } finally {
      setLoading(false);
    }
  }

  // For nutrient visualization (Radar Chart)
  const soilData = [
    { nutrient: "N", value: Number(form.N) || 0 },
    { nutrient: "P", value: Number(form.P) || 0 },
    { nutrient: "K", value: Number(form.K) || 0 },
  ];

  // For crop recommendation (Bar Chart)
  const cropData =
    result?.recommendation?.probabilities ||
    (result?.recommendation?.recommended_crops || []).map((c) => ({
      crop: c,
      probability: Math.random().toFixed(2), // placeholder if backend doesn't return probabilities
    }));

  // Grad-CAM image
  const cam =
    result?.disease?.gradcam ||
    result?.disease?.cam ||
    result?.disease?.cam_path;

  return (
    <div className="max-w-5xl mx-auto bg-white text-gray-900 rounded-2xl shadow-2xl p-8">
      <h2 className="text-center text-3xl font-bold mb-6 bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
        Full Crop & Disease Analysis
      </h2>

      {/* Upload */}
      <div className="mb-4">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => {
            const f = e.target.files[0];
            setFile(f);
            setPreview(URL.createObjectURL(f));
          }}
          className="w-full border border-gray-300 rounded p-2"
        />
      </div>

      {/* Soil Inputs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {Object.keys(form).map((k) => (
          <input
            key={k}
            placeholder={k}
            value={form[k]}
            onChange={(e) => update(k, e.target.value)}
            className="p-2 border border-gray-300 rounded text-center"
          />
        ))}
      </div>

      <button
        onClick={submit}
        className="w-full mt-5 bg-indigo-600 hover:bg-indigo-700 transition text-white font-semibold py-2 rounded-lg"
      >
        {loading ? "Analyzing..." : "Analyze"}
      </button>

      {result && (
        <div className="mt-8 space-y-8">
          {/* Disease Analysis */}
          <div className="p-5 border rounded-2xl bg-gray-50 shadow-inner">
            <h3 className="font-bold text-xl mb-3">Disease Analysis</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {preview && (
                <img
                  src={preview}
                  alt="original leaf"
                  className="rounded-xl shadow-md"
                />
              )}
              {cam && (
                <img
                  src={`http://127.0.0.1:8000/${cam}`}
                  alt="gradcam"
                  className="rounded-xl shadow-md"
                />
              )}
            </div>

            <p className="mt-4">
              <b>Label:</b>{" "}
              {result?.disease?.label || result?.disease?.class || "--"}
            </p>
            <p>
              <b>Confidence:</b>{" "}
              {result?.disease?.confidence
                ? (result.disease.confidence * 100).toFixed(2) + "%"
                : "--"}
            </p>
          </div>

          {/* Soil Composition Chart */}
          <div className="p-5 border rounded-2xl bg-gray-50 shadow-inner">
            <h3 className="font-bold text-xl mb-3">Soil Nutrient Levels</h3>
            <ResponsiveContainer width="100%" height={300}>
              <RadarChart data={soilData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="nutrient" />
                <PolarRadiusAxis />
                <Radar
                  name="Nutrients"
                  dataKey="value"
                  stroke="#4f46e5"
                  fill="#6366f1"
                  fillOpacity={0.6}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          {/* Crop Recommendation */}
          <div className="p-5 border rounded-2xl bg-gray-50 shadow-inner">
            <h3 className="font-bold text-xl mb-3">Crop Recommendation</h3>
            <ul className="list-disc ml-6">
              {(result?.recommendation?.recommended_crops || []).map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>

            {/* Crop probability graph */}
            <div className="mt-4">
              <h4 className="font-semibold mb-2">Top Crop Probabilities</h4>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={cropData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="crop" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="probability" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
