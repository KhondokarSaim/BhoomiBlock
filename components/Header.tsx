
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="bg-white border-b border-slate-100 py-4 sticky top-0 z-50 backdrop-blur-md bg-white/80">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-black text-slate-800 tracking-tight">BHOOMI<span className="text-indigo-600">BLOCK</span></h1>
            <div className="flex items-center gap-2">
               <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest leading-none">Blockchain Land Registry</p>
               <span className="h-3 w-[1px] bg-slate-200"></span>
               <p className="text-[10px] text-indigo-500 font-black uppercase tracking-widest leading-none">WS: SAIMTHESIS</p>
            </div>
          </div>
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-3">
          <div className="flex flex-col items-end mr-2 hidden lg:flex">
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">RPC: 127.0.0.1:7545</span>
             <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Network ID: 5777</span>
          </div>
          <div className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-full text-xs font-bold border border-indigo-100 shadow-sm">
            <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
            Ganache Connected
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
