import React, { useState } from "react";
import axios from "axios";

export default function InputForm({ setResult, setLoading, setError }) {
  const [data, setData] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const values = data.split(",").map(v => parseFloat(v.trim())).filter(v => !isNaN(v));

    if (values.length !== 30) {
      setError("Please enter exactly 30 numeric values separated by commas.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await axios.post(
        "http://localhost:5039/api/fraud/predict",
        { data: values }
      );

      setResult(res.data);
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Error calling fraud detection API. Please check if the server is running.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Analyze Transaction
          </h2>
          <p className="text-gray-600 text-sm leading-relaxed">
            Enter 30 comma-separated numeric values (e.g., Time, V1, V2, ..., Amount)
          </p>
        </div>
        
        <div className="relative">
          <textarea
            rows="4"
            className="w-full p-5 bg-gray-50 border border-gray-300 rounded-2xl text-gray-900 placeholder-gray-500 
                       focus:outline-none focus:border-gray-500 focus:ring-2 focus:ring-gray-400 
                       transition-all duration-300 resize-vertical min-h-[120px]
                       text-lg"
            placeholder="1.5, -2.3, 0.8, 1.2, ..., 100.50"
            value={data}
            onChange={(e) => setData(e.target.value)}
          />
          <button
            type="button"
            onClick={() => navigator.clipboard.readText().then(setData)}
            className="absolute top-3 right-3 p-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl transition-all duration-200 text-sm font-medium"
            title="Paste from clipboard"
          >
            Paste
          </button>
        </div>
        
        <button 
          type="submit"
          className="w-full bg-black hover:bg-gray-900 
                     text-white font-semibold py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl 
                     transition-all duration-300 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
          disabled={!data.trim()}
        >
          Run Fraud Analysis
        </button>
      </div>
    </form>
  );
}

