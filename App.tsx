
import React, { useState, useMemo } from 'react';
import Header from './components/Header.tsx';
import GasAnalysis from './components/GasAnalysis.tsx';
import SolidityCode from './components/SolidityCode.tsx';
import LandList from './components/LandList.tsx';
import { generateMockRecords } from './services/mockData.ts';

type Tab = 'records' | 'contract' | 'gas';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>('records');
  
  const landRecords = useMemo(() => generateMockRecords(100), []);

  return (
    <div className="min-h-screen bg-slate-50 pb-20 text-slate-900">
      <Header />
      
      <main className="max-w-6xl mx-auto px-4 mt-8">
        {/* Navigation Tabs */}
        <div className="flex overflow-x-auto gap-2 mb-8 no-scrollbar pb-2">
          {[
            { id: 'records', label: 'Land Records', icon: '📊' },
            { id: 'contract', label: 'Smart Contract', icon: '📜' },
            { id: 'gas', label: 'Gas Analysis', icon: '⛽' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as Tab)}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold whitespace-nowrap transition-all border ${
                activeTab === tab.id 
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200 border-indigo-600' 
                  : 'bg-white text-slate-600 hover:bg-slate-100 border-slate-200'
              }`}
            >
              <span>{tab.icon}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content Rendering */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {activeTab === 'records' && <LandList records={landRecords} />}

          {activeTab === 'contract' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-2xl font-black text-slate-800 tracking-tight">Solidity Smart Contract</h3>
                <span className="text-xs font-mono bg-slate-200 text-slate-600 px-3 py-1 rounded">Optimized for Ganache</span>
              </div>
              <SolidityCode />
            </div>
          )}

          {activeTab === 'gas' && <GasAnalysis />}
        </div>
      </main>
    </div>
  );
};

export default App;
