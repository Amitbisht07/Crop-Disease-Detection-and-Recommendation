import { useState } from "react";
import axios from "axios";

export default function DiseaseClassifier() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);

  const handleUpload = async () => {
    if (!file) return;

    const formData = new FormData();
    formData.append("image", file);

    const res = await axios.post("http://127.0.0.1:8000/classify_disease", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    setResult(res.data);
  };

  return (
    <div className="p-4 border rounded bg-black text-white max-w-xl mx-auto mb-5">
      <h2 className="text-xl font-semibold mb-3">Disease Classification</h2>

      <input
  type="file"
  accept="image/*"
  onChange={(e) => setFile(e.target.files[0])}
  className="p-2 bg-white text-black border rounded w-full"
/>


      <button
        onClick={handleUpload}
        className="px-4 py-2 bg-blue-600 text-white rounded"
      >
        Classify
      </button>

      {result && (
        <div className="mt-4 p-3 border rounded bg-gray-50">
          <p>Predicted: <b>{result.predicted_class}</b></p>
          <p>Confidence: {(result.confidence * 100).toFixed(2)}%</p>

          {result.gradcam_path && (
            <img
              src={`http://127.0.0.1:8000/${result.gradcam_path}`}
              alt="gradcam"
              className="mt-3 max-w-sm border rounded"
            />
          )}
        </div>
      )}
    </div>
  );
}
