
import React, { useState } from 'react';
import { Student, Payment, FeeStructure } from '../types';
import { DEFAULT_FEE_STRUCTURES } from '../constants';

interface Props {
  students: Student[];
  payments: Payment[];
  onAddPayment: (payment: Omit<Payment, 'id'>) => void;
}

const Finance: React.FC<Props> = ({ students, payments, onAddPayment }) => {
  const [selectedStudentId, setSelectedStudentId] = useState('');
  const [amount, setAmount] = useState('');
  const [method, setMethod] = useState<'Cash' | 'M-Pesa' | 'Bank'>('M-Pesa');

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedStudentId || !amount) return;
    onAddPayment({
      studentId: selectedStudentId,
      amount: parseFloat(amount),
      date: new Date().toISOString().split('T')[0],
      method
    });
    setAmount('');
    setSelectedStudentId('');
    alert('Payment recorded!');
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Finance & Fee Module</h1>
        <p className="text-slate-500">Manage fee collection, student statements, and structures</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
          <h3 className="text-lg font-bold mb-6 text-slate-800">Record Fee Payment</h3>
          <form onSubmit={handlePayment} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Learner</label>
              <select
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={selectedStudentId}
                onChange={e => setSelectedStudentId(e.target.value)}
              >
                <option value="">Select a student...</option>
                {students.map(s => (
                  <option key={s.id} value={s.id}>{s.name} ({s.admissionNo})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Amount (KES)</label>
              <input
                type="number"
                required
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                value={amount}
                onChange={e => setAmount(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Payment Method</label>
              <div className="flex space-x-2">
                {['M-Pesa', 'Cash', 'Bank'].map(m => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMethod(m as any)}
                    className={`flex-1 py-2 rounded-lg text-sm border ${
                      method === m ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="submit"
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 rounded-xl font-bold transition-all"
            >
              Record Payment
            </button>
          </form>
        </div>

        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
            <h3 className="font-bold text-slate-800">Recent Collection Log</h3>
            <button className="text-emerald-600 hover:underline text-sm font-medium">Export Excel</button>
          </div>
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-400 text-xs uppercase">
                <th className="px-6 py-4">Date</th>
                <th className="px-6 py-4">Learner</th>
                <th className="px-6 py-4">Method</th>
                <th className="px-6 py-4">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {payments.map(p => {
                const s = students.find(std => std.id === p.studentId);
                return (
                  <tr key={p.id}>
                    <td className="px-6 py-4 text-sm text-slate-600">{p.date}</td>
                    <td className="px-6 py-4">
                      <p className="font-medium text-slate-800">{s?.name}</p>
                      <p className="text-xs text-slate-400">{s?.admissionNo}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 bg-slate-100 rounded text-xs">{p.method}</span>
                    </td>
                    <td className="px-6 py-4 font-bold text-emerald-600">KES {p.amount.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Finance;
