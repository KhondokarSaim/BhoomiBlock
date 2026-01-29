
import React from 'react';
import { LandRecord } from '../types.ts';

interface LandListProps {
  records: LandRecord[];
}

const LandList: React.FC<LandListProps> = ({ records }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      <div className="p-6 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Land Registry Database (100 Records)</h3>
          <p className="text-xs text-slate-500 mt-1">Live data showing ownership status and transaction history</p>
        </div>
        <div className="flex gap-2">
           <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold border border-emerald-200 uppercase">50 Transferred</span>
           <span className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-[10px] font-bold border border-indigo-200 uppercase">50 Registered</span>
        </div>
      </div>
      <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 text-slate-500 text-[10px] uppercase tracking-wider font-bold">
              <th className="px-6 py-4">Mouza & Dag No.</th>
              <th className="px-6 py-4">Owner & NID</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Transaction ID</th>
              <th className="px-6 py-4">IPFS CID</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {records.map((record) => (
              <tr key={record.id} className={`hover:bg-indigo-50/30 transition-colors text-sm ${record.isTransferred ? 'bg-emerald-50/10' : ''}`}>
                <td className="px-6 py-4">
                  <div className="font-bold text-slate-800">{record.mouza}</div>
                  <div className="text-[10px] text-slate-400">Dag: {record.dagNumber} | Khatian: {record.khatian}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-slate-700 font-medium">{record.ownerName}</div>
                  <div className="text-[10px] font-mono text-slate-400">{record.ownerNid}</div>
                </td>
                <td className="px-6 py-4">
                  {record.isTransferred ? (
                    <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 rounded text-[10px] font-bold border border-emerald-200">Transferred</span>
                  ) : (
                    <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded text-[10px] font-bold border border-blue-200">Registered</span>
                  )}
                </td>
                <td className="px-6 py-4 font-mono text-[10px] text-slate-500">
                  {record.transactionId ? (
                    <span className="bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">{record.transactionId}</span>
                  ) : (
                    <span className="text-slate-300 italic">Static Record</span>
                  )}
                </td>
                <td className="px-6 py-4 font-mono text-[10px] text-indigo-400 truncate max-w-[80px]">
                  {record.ipfsHash}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LandList;
