import { useState } from "react";
import axios from "axios";

export default function CropReco() {
  const [form, setForm] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      const res = await axios.post("http://127.0.0.1:8000/recommend_crop", form);
      console.log(res.data);
      setResult(res.data);
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to get crop recommendation.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 border rounded-xl bg-white max-w-2xl mx-auto mt-10 shadow-lg">
      <h2 className="text-2xl font-semibold mb-4 text-center text-green-700">
        Crop Recommendation
      </h2>

      {/* Input Form */}
      <div className="grid grid-cols-2 gap-3">
        {["N", "P", "K", "pH", "temperature", "humidity", "rainfall"].map((k) => (
          <input
            key={k}
            name={k}
            placeholder={k}
            onChange={handleChange}
            className="border p-2 rounded bg-gray-100 text-black focus:outline-none focus:ring-2 focus:ring-green-400"
          />
        ))}
      </div>

      <button
        onClick={handleSubmit}
        disabled={loading}
        className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-2 rounded transition disabled:opacity-60"
      >
        {loading ? "Analyzing..." : "Recommend"}
      </button>

      {/* Result Section */}
      {result && (
        <div className="mt-6 p-5 border rounded-lg bg-gray-50">
          <h3 className="font-bold mb-4 text-lg text-green-700">
            Top Recommended Crops
          </h3>

          {result?.recommended_crops?.length > 0 ? (
            <div className="space-y-4">
              {result.recommended_crops.map((crop, i) => (
                <div
                  key={i}
                  className="flex items-center bg-white shadow-sm rounded-lg p-3 hover:shadow-md transition"
                >
                  <div className="text-xl font-bold text-green-600 mr-3">
                    #{i + 1}
                  </div>

                  {/* Crop Image */}
                  <img
                    src={`/assets/crops/${crop.toLowerCase()}.jpg`}
                    onError={(e) => (e.target.src = "/assets/crops/default.jpg")}
                    alt={crop}
                    className="w-16 h-16 object-cover rounded-lg mr-3 border"
                  />

                  {/* Crop Info */}
                  <div className="flex-1">
                    <div className="font-semibold text-gray-800 capitalize">
                      {crop}
                    </div>
                    <div className="text-sm text-gray-600">
                      Confidence:{" "}
                      <b className="text-green-700">
                        {(result.probs[crop] * 100).toFixed(2)}%
                      </b>
                    </div>

                    {/* Progress Bar */}
                    <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${(result.probs[crop] * 100).toFixed(2)}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500 italic">
              No recommendations available.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
