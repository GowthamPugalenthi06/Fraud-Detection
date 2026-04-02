import React from "react";

const getRiskColor = (riskLevel) => {
  switch (riskLevel.toLowerCase()) {
    case 'low': return 'bg-gray-200';
    case 'medium': return 'bg-gray-400';
    case 'high': return 'bg-black';
    default: return 'bg-gray-500';
  }
};

const getRiskIcon = (riskLevel) => {
  switch (riskLevel.toLowerCase()) {
    case 'low': return '✓';
    case 'medium': return '!';
    case 'high': return '!!';
    default: return '?';
  }
};

export default function ResultCard({ result }) {
  if (!result) return null;

  return (
    <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg animate-in hover:shadow-xl transition-all duration-300">
      <div className="space-y-6">
        <div className="text-center">
          
          <p className="text-3xl font-bold text-left text-gray-900">Analysis Complete</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded-lg">
                <span className="text-lg font-bold text-gray-700">AI</span>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Prediction</p>
                <p className="text-2xl font-bold text-gray-900">
                  {result.prediction ? 'Fraud' : 'Legitimate'}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <span className="text-2xl font-bold text-gray-700">{getRiskIcon(result.risk_level)}</span>
              <div>
                <p className="text-sm font-medium text-gray-500 uppercase tracking-wide">Risk Level</p>
                <p className={`text-xl font-bold px-3 py-1 rounded-lg ${getRiskColor(result.risk_level)} text-white`}>
                  {result.risk_level}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-gray-600 text-sm font-medium">Fraud Probability</span>
                <span className="text-2xl font-bold text-gray-900">{Math.round(result.fraud_probability * 100)}%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className={`h-3 rounded-full transition-all duration-1000 bg-black ${getRiskColor(result.risk_level) === 'bg-black' ? 'bg-gray-800' : ''}`}
                  style={{ width: `${result.fraud_probability * 100}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 border-t border-gray-200">
          <div className="flex items-start space-x-3">
         
            <div>
              <p className="text-lg font-semibold text-gray-900 mb-3">Explanation</p>
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap max-h-32 overflow-y-auto">
                {result.explanation || "No detailed explanation available."}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-4">
          <button className="px-6 py-2 bg-gray-100 hover:bg-gray-200 border border-gray-300 rounded-xl text-gray-700 text-sm font-medium transition-all duration-200">
            Analyze Again
          </button>
          <button className="px-6 py-2 bg-black hover:bg-gray-900 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-sm">
            Share Report
          </button>
        </div>
      </div>
    </div>
  );
}

