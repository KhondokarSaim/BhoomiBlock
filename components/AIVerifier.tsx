
import React, { useState } from 'react';
import { analyzeLandDocument } from '../services/geminiService';
import { AIAnalysisResult } from '../types';

const AIVerifier: React.FC = () => {
  const [docText, setDocText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AIAnalysisResult | null>(null);

  const handleVerify = async () => {
    if (!docText.trim()) return;
    setLoading(true);
    try {
      const analysis = await analyzeLandDocument(docText);
      setResult(analysis);
    } catch (error) {
      console.error(error);
      alert('Verification failed. Check API key or connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-indigo-100 text-indigo-600 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-800">AI Document Verifier (Gemini API)</h3>
      </div>

      <textarea
        value={docText}
        onChange={(e) => setDocText(e.target.value)}
        placeholder="Paste deed text or OCR transcript here for analysis..."
        className="w-full h-40 p-4 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none mb-4"
      />

      <button
        onClick={handleVerify}
        disabled={loading || !docText.trim()}
        className={`w-full py-3 rounded-xl font-bold text-white transition-all ${
          loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-95 shadow-lg shadow-indigo-200'
        }`}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Analyzing Metadata...
          </span>
        ) : 'Run AI Verification'}
      </button>

      {result && (
        <div className={`mt-6 p-5 rounded-xl border ${result.isAuthentic ? 'bg-emerald-50 border-emerald-100' : 'bg-rose-50 border-rose-100'}`}>
          <div className="flex justify-between items-center mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${result.isAuthentic ? 'bg-emerald-200 text-emerald-800' : 'bg-rose-200 text-rose-800'}`}>
              {result.isAuthentic ? 'Authentic' : 'Suspicious'}
            </span>
            <span className="text-slate-600 font-medium">Confidence: {result.score}%</span>
          </div>
          <h4 className="font-bold text-slate-800 mb-2">Analysis Results:</h4>
          <ul className="space-y-1">
            {result.observations.map((obs, i) => (
              <li key={i} className="text-sm text-slate-700 flex gap-2">
                <span className="text-indigo-500">•</span> {obs}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AIVerifier;
