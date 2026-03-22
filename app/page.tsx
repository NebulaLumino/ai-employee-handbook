'use client';
import { useState } from 'react';

export default function EmployeeHandbookPage() {
  const [form, setForm] = useState({ companyName: '', industry: '', size: '', culture: '', policies: '', benefits: '' });
  const [handbook, setHandbook] = useState('');
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true);
    const res = await fetch('/api/generate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
    const data = await res.json();
    setHandbook(data.handbook || 'Error generating handbook.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-2">📘 Employee Handbook Generator</h1>
        <p className="text-slate-400 mb-8">Generate professional employee handbook sections for your company</p>
        <div className="grid grid-cols-2 gap-4 mb-6">
          <input placeholder="Company Name" className="bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white" value={form.companyName} onChange={e => setForm({...form, companyName: e.target.value})} />
          <input placeholder="Industry" className="bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white" value={form.industry} onChange={e => setForm({...form, industry: e.target.value})} />
          <input placeholder="Company Size (e.g. 50 employees)" className="bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white" value={form.size} onChange={e => setForm({...form, size: e.target.value})} />
          <input placeholder="Company Culture" className="bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white" value={form.culture} onChange={e => setForm({...form, culture: e.target.value})} />
        </div>
        <textarea placeholder="Key Policies (e.g. Remote work, PTO, Code of conduct)" className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white mb-4 h-24" value={form.policies} onChange={e => setForm({...form, policies: e.target.value})} />
        <textarea placeholder="Benefits (e.g. Health insurance, 401k, Parental leave)" className="w-full bg-slate-800 border border-slate-600 rounded px-3 py-2 text-white mb-4 h-24" value={form.benefits} onChange={e => setForm({...form, benefits: e.target.value})} />
        <button onClick={generate} disabled={loading} className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 px-6 py-3 rounded font-semibold w-full">
          {loading ? 'Generating...' : 'Generate Handbook'}
        </button>
        {handbook && <div className="mt-8 bg-slate-800 rounded-lg p-6"><pre className="whitespace-pre-wrap text-sm text-slate-300">{handbook}</pre></div>}
      </div>
    </div>
  );
}
