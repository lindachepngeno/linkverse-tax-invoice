"use client";
import React, { useState } from 'react';

export default function LinkverseDocument() {
  const [items, setItems] = useState([{ description: '', unit: '', qty: 1, price: 0 }]);
  const [project, setProject] = useState('');

  const updateItem = (index: number, field: string, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    setItems(newItems);
  };

  const addItem = () => setItems([...items, { description: '', unit: '', qty: 1, price: 0 }]);
  
  const total = items.reduce((sum, item) => sum + (item.qty * item.price), 0);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-12 font-sans text-slate-900">
      <div className="max-w-4xl mx-auto bg-white shadow-2xl rounded-sm overflow-hidden border-t-8 border-blue-600">
        
        {/* HEADER SECTION - LINKVERSE SOLUTIONS */}
        <div className="p-8 border-b border-slate-100 flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-black text-slate-900 tracking-tight">
              Linkverse Solutions
            </h1>
            <div className="mt-4 space-y-1 text-slate-600 text-sm font-medium">
              <p className="flex items-center gap-2">
                <span>📧</span> Info@linkverse.co.ke
              </p>
              <p className="flex items-center gap-2">
                <span>📞</span> 0713540212 / 0726511027
              </p>
            </div>
          </div>
          <div className="text-right">
            <h2 className="text-blue-600 text-xl font-bold uppercase tracking-widest">Bill of Quantities</h2>
            <p className="text-slate-400 mt-1 font-mono text-sm">REF: {Math.floor(Math.random() * 10000)}</p>
            <p className="text-slate-500 mt-4 font-medium">{new Date().toLocaleDateString('en-GB')}</p>
          </div>
        </div>

        {/* PROJECT DETAILS */}
        <div className="p-8 bg-slate-50/50">
          <label className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Project / Client Name</label>
          <input 
            className="w-full bg-transparent border-b border-slate-200 text-xl py-1 outline-none focus:border-blue-500 transition-colors"
            placeholder="Enter project or client name..."
            value={project}
            onChange={(e) => setProject(e.target.value)}
          />
        </div>

        {/* BQ TABLE */}
        <div className="p-8">
          <div className="grid grid-cols-12 gap-4 mb-4 text-[10px] uppercase font-bold text-slate-400 tracking-widest px-2">
            <div className="col-span-5">Description of Works</div>
            <div className="col-span-2">Unit</div>
            <div className="col-span-1 text-center">Qty</div>
            <div className="col-span-2 text-right">Rate</div>
            <div className="col-span-2 text-right">Amount</div>
          </div>

          <div className="space-y-3">
            {items.map((item, index) => (
              <div key={index} className="grid grid-cols-12 gap-4 items-center bg-slate-50 p-2 rounded-md group border border-transparent hover:border-slate-200 transition-all">
                <input 
                  className="col-span-5 bg-transparent outline-none font-medium" 
                  placeholder="Task/Item description..." 
                  value={item.description}
                  onChange={(e) => updateItem(index, 'description', e.target.value)}
                />
                <input 
                  className="col-span-2 bg-transparent outline-none text-slate-500" 
                  placeholder="e.g. Pcs/Bags" 
                  value={item.unit}
                  onChange={(e) => updateItem(index, 'unit', e.target.value)}
                />
                <input 
                  type="number" 
                  className="col-span-1 bg-transparent outline-none text-center" 
                  value={item.qty}
                  onChange={(e) => updateItem(index, 'qty', parseFloat(e.target.value) || 0)}
                />
                <input 
                  type="number" 
                  className="col-span-2 bg-transparent outline-none text-right font-mono text-sm" 
                  placeholder="0.00"
                  onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value) || 0)}
                />
                <div className="col-span-2 text-right font-bold text-blue-900 font-mono">
                  KSh {(item.qty * item.price).toLocaleString()}
                </div>
              </div>
            ))}
          </div>

          <button 
            onClick={addItem}
            className="mt-6 text-xs font-bold text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-1 print:hidden"
          >
            + ADD NEW LINE
          </button>
        </div>

        {/* TOTAL SECTION */}
        <div className="p-8 border-t border-slate-100 flex flex-col items-end bg-slate-50/30">
          <div className="flex flex-col items-end mb-8">
            <p className="text-slate-400 uppercase font-bold text-[10px] tracking-[0.2em] mb-1">Total Amount (KSh)</p>
            <span className="text-5xl font-black text-slate-900 font-mono">
              KSh {total.toLocaleString()}
            </span>
          </div>

          <button 
            onClick={() => window.print()}
            className="bg-slate-900 hover:bg-black text-white font-bold py-4 px-10 rounded-xl transition-all shadow-lg active:scale-95 flex items-center gap-2 print:hidden"
          >
            🖨️ Print / Save as PDF
          </button>
        </div>
        
        <div className="p-8 pt-0 text-[9px] text-slate-400 text-center uppercase tracking-[0.3em] font-medium">
          Official Document - Linkverse Solutions
        </div>
      </div>
    </div>
  );
}