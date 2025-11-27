import React, { useState, useEffect } from 'react';
import { Plane, Hotel, Wallet, Trash2, Plus } from 'lucide-react';
import { FLIGHTS, HOTELS } from '../constants';
import { Expense } from '../types';

const Tools: React.FC = () => {
  const [activeSection, setActiveSection] = useState<'info' | 'expenses'>('info');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [newItem, setNewItem] = useState('');
  const [newAmount, setNewAmount] = useState('');
  const [currency, setCurrency] = useState<'JPY' | 'TWD'>('JPY');

  useEffect(() => {
    const saved = localStorage.getItem('trip_expenses');
    if (saved) {
      setExpenses(JSON.parse(saved));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('trip_expenses', JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItem || !newAmount) return;
    const expense: Expense = {
      id: Date.now().toString(),
      item: newItem,
      amount: parseFloat(newAmount),
      currency,
      date: new Date().toLocaleDateString(),
    };
    setExpenses([expense, ...expenses]);
    setNewItem('');
    setNewAmount('');
  };

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter(e => e.id !== id));
  };

  const totalJPY = expenses.filter(e => e.currency === 'JPY').reduce((acc, curr) => acc + curr.amount, 0);
  const totalTWD = expenses.filter(e => e.currency === 'TWD').reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="p-5 pb-24 space-y-6 animate-in fade-in">
      <h1 className="text-2xl font-bold text-stone-800 mt-4">工具箱</h1>

      {/* Segment Control */}
      <div className="flex p-1 bg-stone-200 rounded-xl mb-6">
        <button
          onClick={() => setActiveSection('info')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeSection === 'info' ? 'bg-white shadow-sm text-stone-800' : 'text-stone-500'}`}
        >
          旅遊資訊
        </button>
        <button
          onClick={() => setActiveSection('expenses')}
          className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${activeSection === 'expenses' ? 'bg-white shadow-sm text-stone-800' : 'text-stone-500'}`}
        >
          記帳本
        </button>
      </div>

      {activeSection === 'info' ? (
        <div className="space-y-6">
          <section>
            <h2 className="text-sm font-bold text-stone-400 uppercase mb-3 flex items-center">
              <Plane size={16} className="mr-2" /> 航班資訊
            </h2>
            <div className="space-y-3">
              {FLIGHTS.map((flight) => (
                <div key={flight.flightNumber} className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold text-stone-800">{flight.airline}</span>
                    <span className="bg-blue-50 text-blue-700 text-xs px-2 py-1 rounded font-mono font-bold">{flight.flightNumber}</span>
                  </div>
                  <div className="flex justify-between items-center text-sm text-stone-600 mb-2">
                    <div className="text-center">
                      <div className="font-bold text-lg">{flight.departs.airport.split(' ')[0]}</div>
                      <div className="text-xs">{flight.departs.time}</div>
                    </div>
                    <div className="h-px bg-stone-300 w-12 mx-2 relative">
                      <Plane size={12} className="absolute -top-1.5 left-1/2 -ml-1.5 text-stone-300 transform rotate-90" />
                    </div>
                    <div className="text-center">
                      <div className="font-bold text-lg">{flight.arrives.airport.split(' ')[0]}</div>
                      <div className="text-xs">{flight.arrives.time}</div>
                    </div>
                  </div>
                  {flight.bookingRef && (
                    <div className="mt-3 pt-3 border-t border-dashed border-stone-200">
                      <p className="text-xs text-stone-400">訂位代號</p>
                      <p className="font-mono text-sm font-bold text-stone-800">{flight.bookingRef}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section>
            <h2 className="text-sm font-bold text-stone-400 uppercase mb-3 flex items-center">
              <Hotel size={16} className="mr-2" /> 住宿資訊
            </h2>
            <div className="space-y-3">
              {HOTELS.map((hotel, idx) => (
                <div key={idx} className="bg-white p-4 rounded-xl border border-stone-100 shadow-sm">
                  <h3 className="font-bold text-stone-800 mb-1">{hotel.name}</h3>
                  <p className="text-xs font-medium text-stone-500 bg-stone-100 inline-block px-2 py-1 rounded mb-2">{hotel.dates}</p>
                  <p className="text-sm text-stone-600 mb-1">{hotel.address}</p>
                  {hotel.notes && (
                    <p className="text-xs text-stone-400 italic mt-1">{hotel.notes.join(', ')}</p>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-stone-800 p-4 rounded-2xl text-white">
              <p className="text-xs text-stone-400 mb-1">日幣總計 (JPY)</p>
              <p className="text-2xl font-bold">¥{totalJPY.toLocaleString()}</p>
            </div>
            <div className="bg-white border border-stone-200 p-4 rounded-2xl text-stone-800">
              <p className="text-xs text-stone-400 mb-1">台幣總計 (TWD)</p>
              <p className="text-2xl font-bold">${totalTWD.toLocaleString()}</p>
            </div>
          </div>

          {/* Input Form */}
          <form onSubmit={addExpense} className="bg-white p-4 rounded-xl shadow-sm border border-stone-100">
            <div className="space-y-3">
              <input
                type="text"
                placeholder="項目名稱 (例如: 晚餐)"
                value={newItem}
                onChange={(e) => setNewItem(e.target.value)}
                className="w-full bg-stone-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-stone-200 outline-none"
              />
              <div className="flex gap-2">
                <input
                  type="number"
                  placeholder="金額"
                  value={newAmount}
                  onChange={(e) => setNewAmount(e.target.value)}
                  className="w-2/3 bg-stone-50 border-none rounded-lg p-3 text-sm focus:ring-2 focus:ring-stone-200 outline-none"
                />
                <select
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as any)}
                  className="w-1/3 bg-stone-50 border-none rounded-lg p-3 text-sm font-bold text-stone-600 outline-none"
                >
                  <option value="JPY">日幣</option>
                  <option value="TWD">台幣</option>
                </select>
              </div>
              <button
                type="submit"
                className="w-full bg-primary text-white font-bold py-3 rounded-lg flex items-center justify-center space-x-2 active:opacity-90"
              >
                <Plus size={18} />
                <span>新增消費</span>
              </button>
            </div>
          </form>

          {/* List */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-stone-400 uppercase mb-2">消費紀錄</h3>
            {expenses.length === 0 ? (
              <div className="text-center py-8 text-stone-400 text-sm">目前沒有紀錄。</div>
            ) : (
              expenses.map((expense) => (
                <div key={expense.id} className="flex justify-between items-center bg-white p-3 rounded-xl border border-stone-100">
                  <div className="flex items-center space-x-3">
                    <div className="bg-stone-100 p-2 rounded-full text-stone-400">
                      <Wallet size={16} />
                    </div>
                    <div>
                      <p className="font-bold text-stone-800 text-sm">{expense.item}</p>
                      <p className="text-xs text-stone-400">{expense.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="font-bold text-stone-700">
                      {expense.currency === 'JPY' ? '¥' : '$'} {expense.amount.toLocaleString()}
                    </span>
                    <button onClick={() => deleteExpense(expense.id)} className="text-red-300 hover:text-red-500">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Tools;