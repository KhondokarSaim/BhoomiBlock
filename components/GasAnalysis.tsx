
import React from 'react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  Cell,
  LabelList
} from 'recharts';

const GasAnalysis: React.FC = () => {
  const GAS_PRICE_GWEI = 20;

  const gasData = [
    { name: 'Smart Contract Deployment', value: 2930431, color: '#4f46e5' },
    { name: 'Khatian Mutation (Transfer)', value: 474367, color: '#6366f1' },
    { name: 'Initial Khatian Registration', value: 818432, color: '#818cf8' },
    { name: 'User Identity Registration', value: 204868, color: '#a5b4fc' },
  ].sort((a, b) => b.value - a.value).map(item => ({
    ...item,
    gweiCost: item.value * GAS_PRICE_GWEI
  }));

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="bg-slate-900 text-white p-4 shadow-2xl border border-slate-700 rounded-xl animate-in fade-in duration-200 max-w-[280px]">
          <p className="text-[10px] font-black uppercase tracking-widest text-indigo-300 mb-2 leading-tight">{data.name}</p>
          <div className="space-y-1 border-t border-slate-800 pt-2">
            <div className="flex justify-between gap-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Gas Units:</span>
              <span className="text-xs font-black">{data.value.toLocaleString()}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Gas Price:</span>
              <span className="text-xs font-black text-indigo-300">{GAS_PRICE_GWEI} Gwei</span>
            </div>
            <div className="flex justify-between gap-4 mt-1 border-t border-slate-800 pt-1">
              <span className="text-[10px] text-indigo-400 font-black uppercase">Total Cost:</span>
              <span className="text-sm font-black text-white">{data.gweiCost.toLocaleString()} Gwei</span>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-all group">
          <div className="flex justify-between items-start mb-3">
             <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
             </div>
             <span className="text-[9px] font-black text-indigo-400 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100 uppercase tracking-tighter">Verified</span>
          </div>
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Contract Deployment</h4>
          <div className="text-2xl font-black text-slate-800">{(2930431 * GAS_PRICE_GWEI).toLocaleString()} <span className="text-sm font-bold text-slate-400 ml-1">Gwei</span></div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-all group">
           <div className="flex justify-between items-start mb-3">
             <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" /></svg>
             </div>
          </div>
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Mutation (Transfer) Cost</h4>
          <div className="text-2xl font-black text-slate-800">{(474367 * GAS_PRICE_GWEI).toLocaleString()} <span className="text-sm font-bold text-slate-400 ml-1">Gwei</span></div>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:border-indigo-200 transition-all group">
           <div className="flex justify-between items-start mb-3">
             <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
             </div>
          </div>
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Standard Gas Price</h4>
          <div className="text-2xl font-black text-slate-800">{GAS_PRICE_GWEI} <span className="text-sm font-bold text-slate-400 ml-1">Gwei/unit</span></div>
        </div>
      </div>

      <div className="bg-white p-8 md:p-12 rounded-[48px] shadow-sm border border-slate-100 relative overflow-hidden">
        <div className="mb-12">
           <h3 className="text-2xl font-black text-slate-800 tracking-tight text-center mb-1">Gas Consumption Analysis</h3>
           <p className="text-center text-xs font-bold text-slate-400 uppercase tracking-tighter">Analysis based on @{GAS_PRICE_GWEI} Gwei per unit</p>
           <div className="w-12 h-1 bg-indigo-600 mx-auto rounded-full mt-4"></div>
        </div>
        
        <div className="h-[550px] w-full relative">
          <div className="absolute inset-0 flex flex-col pointer-events-none">
            {gasData.map((_, i) => (
              <div 
                key={`stripe-${i}`} 
                className={`flex-1 ${i % 2 === 1 ? 'bg-indigo-50/30' : 'bg-transparent'}`}
                style={{ height: `${100 / gasData.length}%` }}
              ></div>
            ))}
          </div>

          <ResponsiveContainer width="100%" height="100%">
            <BarChart 
              data={gasData} 
              layout="vertical" 
              margin={{ top: 20, right: 120, left: 20, bottom: 20 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
              <XAxis 
                type="number" 
                axisLine={false} 
                tickLine={false} 
                fontSize={10} 
                fontWeight={700}
                tick={{ fill: '#94a3b8' }}
                tickFormatter={(val) => val.toLocaleString()}
              />
              <YAxis 
                type="category" 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                fontSize={10} 
                fontWeight={700}
                width={200}
                tick={{ fill: '#475569' }}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(79, 70, 229, 0.05)' }} />
              <Bar 
                dataKey="value" 
                barSize={32}
                animationDuration={2000}
                radius={[0, 4, 4, 0]}
              >
                {gasData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
                <LabelList 
                  dataKey="value" 
                  position="right" 
                  offset={15}
                  formatter={(val: number) => `${val.toLocaleString()} Units`}
                  className="font-black text-[10px] fill-indigo-600" 
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-8 bg-slate-50/50 border-b border-slate-100">
           <h4 className="font-black text-slate-800 tracking-tight">Technical Gas Cost Breakdown</h4>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
             <thead>
                <tr className="bg-slate-50 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
                   <th className="px-10 py-5">Operation (Transaction Type)</th>
                   <th className="px-10 py-5 text-right">Gas Units</th>
                   <th className="px-10 py-5 text-right">Cost (Gwei @ 20)</th>
                </tr>
             </thead>
             <tbody className="divide-y divide-slate-50">
                {gasData.map((row, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                     <td className="px-10 py-5">
                        <div className="flex items-center gap-3">
                           <div className="w-2 h-2 rounded-full" style={{backgroundColor: row.color}}></div>
                           <span className="font-bold text-slate-700 text-sm">{row.name}</span>
                        </div>
                     </td>
                     <td className="px-10 py-5 text-right font-mono text-xs text-slate-500 font-bold">
                        {row.value.toLocaleString()}
                     </td>
                     <td className="px-10 py-5 text-right font-mono text-sm text-indigo-600 font-black">
                        {row.gweiCost.toLocaleString()}
                     </td>
                  </tr>
                ))}
             </tbody>
          </table>
        </div>
      </div>

      <div className="bg-slate-900 p-8 rounded-[40px] text-white flex flex-col md:flex-row items-center gap-8 shadow-2xl relative overflow-hidden group">
         <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-1/4 translate-y-1/4 group-hover:scale-110 transition-transform duration-700">
            <svg className="w-64 h-64" fill="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
         </div>
         <div className="flex-1 relative z-10">
            <h4 className="text-lg font-black text-white mb-1">Academic Gas Analysis Report</h4>
            <p className="text-slate-400 text-sm font-medium leading-relaxed max-w-2xl">
              Calculated at a baseline of 20 Gwei per unit. Ethereum network traffic may fluctuate costs. 'Smart Contract Deployment' remains the most expensive operation at { (2930431 * GAS_PRICE_GWEI).toLocaleString() } Gwei.
            </p>
         </div>
         <div className="text-right shrink-0 relative z-10 bg-white/5 px-6 py-4 rounded-3xl backdrop-blur-md border border-white/10">
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Baseline Price</div>
            <div className="text-3xl font-black text-indigo-400">{GAS_PRICE_GWEI} Gwei</div>
         </div>
      </div>
    </div>
  );
};

export default GasAnalysis;
