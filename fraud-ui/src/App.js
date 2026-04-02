import React, { useState } from "react";
import InputForm from "./components/InputForm";
import ResultCard from "./components/ResultCard";
import LoadingSpinner from "./components/LoadingSpinner";
import "./App.css";

function App() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  return (
    <div className="min-h-screen bg-black">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl md:text-4xl font-bold text-black">
            Fraud Detection AI
          </h1>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">

          <div>
            <InputForm 
              setResult={setResult} 
              setLoading={setLoading}
              setError={setError}
            />
          </div>
          
          <div className="space-y-6">
            {loading && <LoadingSpinner />}
            
            {error && (
              <div className="bg-gray-100 border border-gray-300 rounded-2xl p-6 text-center">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Error</h3>
                <p className="text-gray-700 text-lg">{error}</p>
              </div>
            )}
            
            <ResultCard result={result} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;

