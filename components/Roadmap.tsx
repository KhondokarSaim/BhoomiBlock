
import React from 'react';

const Roadmap: React.FC = () => {
  const steps = [
    {
      title: 'Environment Setup (Ganache)',
      description: 'Install Node.js and initialize Ganache. Create a new workspace (SAIMTHESIS). Set RPC Server to HTTP://127.0.0.1:7545 and Network ID to 5777.',
      tools: ['Truffle', 'Ganache', 'Node.js']
    },
    {
      title: 'Smart Contract Development',
      description: 'Write BhoomiRegistry.sol using Solidity. Implement data structures for land parcels and ownership mutation logic optimized for high throughput.',
      tools: ['Solidity v0.8.19', 'OpenZeppelin']
    },
    {
      title: 'Local Deployment',
      description: 'Execute truffle migrate to deploy the contract to the SAIMTHESIS workspace. Initialization cost is estimated at 2,930,431 gas units.',
      tools: ['Truffle Suite', 'Web3.js']
    },
    {
      title: 'IPFS Integration',
      description: 'Generate CID for scanned deed documents using IPFS. Store these hashes securely within the smart contract state.',
      tools: ['IPFS', 'Pinata API']
    },
    {
      title: 'AI Fraud Detection',
      description: 'Integrate Google Gemini API to analyze deed text. The model verifies consistency between Mouza, Khatian, and Dag numbers to flag anomalies.',
      tools: ['Gemini-3-Flash', 'AI Verifier']
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center bg-slate-900 p-6 rounded-[32px] text-white shadow-xl mb-8 border border-slate-800">
         <div>
            <h3 className="text-xl font-black tracking-tight">System Configuration</h3>
            <p className="text-xs text-slate-400 font-medium">SAIMTHESIS Project Environment</p>
         </div>
         <div className="text-right">
            <div className="text-indigo-400 font-mono text-sm font-bold">RPC: 127.0.0.1:7545</div>
            <div className="text-emerald-400 font-mono text-sm font-bold">Network ID: 5777</div>
         </div>
      </div>

      <div className="relative">
        <div className="absolute left-4 top-0 bottom-0 w-1 bg-indigo-100 hidden md:block"></div>
        <div className="space-y-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative md:pl-12">
              <div className="absolute left-0 top-1 w-8 h-8 bg-indigo-600 text-white rounded-full flex items-center justify-center font-bold text-sm shadow-lg hidden md:flex">
                {idx + 1}
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-colors">
                <h4 className="text-lg font-bold text-slate-800 mb-2">{step.title}</h4>
                <p className="text-slate-600 mb-4 text-sm leading-relaxed">{step.description}</p>
                <div className="flex flex-wrap gap-2">
                  {step.tools.map(tool => (
                    <span key={tool} className="px-2 py-1 bg-indigo-50 text-indigo-600 rounded text-[10px] font-black uppercase tracking-widest border border-indigo-100">
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
