import React, { useState, useCallback } from 'react';
import { calculateAge, Age } from '../utils/DateMath';

const AgeCalculatorTool: React.FC = () => {
  const today = new Date().toISOString().split('T')[0];
  const [birthDate, setBirthDate] = useState<string>('');
  const [targetDate, setTargetDate] = useState<string>(today);
  const [useCurrentDate, setUseCurrentDate] = useState<boolean>(true);
  const [calculatedAge, setCalculatedAge] = useState<Age | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleCalculate = useCallback(() => {
    if (!birthDate) {
      setError('Please select a birthdate.');
      setCalculatedAge(null);
      return;
    }

    const birthD = new Date(birthDate);
    const targetD = useCurrentDate ? new Date() : new Date(targetDate);

    // Adjust for timezone offset to prevent off-by-one day errors
    birthD.setMinutes(birthD.getMinutes() + birthD.getTimezoneOffset());
    targetD.setMinutes(targetD.getMinutes() + targetD.getTimezoneOffset());

    if (birthD > targetD) {
      setError('Birthdate cannot be in the future of the target date.');
      setCalculatedAge(null);
      return;
    }

    setError(null);
    setCalculatedAge(calculateAge(birthD, targetD));
  }, [birthDate, targetDate, useCurrentDate]);
  
  const ResultCard: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="bg-purple-500/10 backdrop-blur-sm p-4 rounded-lg text-center border border-purple-500/20">
      <p className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-400">{value}</p>
      <p className="text-sm text-slate-300 uppercase tracking-widest">{label}</p>
    </div>
  );

  return (
    <section id="calculator-tool" className="flex flex-col items-center">
      <div className="w-full max-w-4xl bg-slate-900/50 backdrop-blur-lg rounded-2xl shadow-2xl p-6 md:p-10 border border-white/10">
        <p className="text-center text-slate-400 mb-2">Discover your journey through time.</p>
        <h1 className="text-3xl md:text-4xl font-bold text-center mb-6">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-pink-500">Age Calculator</span>
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end mb-6">
          <div>
            <label htmlFor="birthdate" className="block mb-2 text-sm font-medium text-slate-300">Your Birthdate</label>
            <input 
              type="date" 
              id="birthdate"
              value={birthDate}
              onChange={(e) => setBirthDate(e.target.value)}
              className="w-full bg-slate-800/70 border border-slate-600 rounded-md p-3 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="targetdate" className="block mb-2 text-sm font-medium text-slate-300">Calculate Age At</label>
            <input 
              type="date" 
              id="targetdate"
              value={targetDate}
              onChange={(e) => setTargetDate(e.target.value)}
              disabled={useCurrentDate}
              className="w-full bg-slate-800/70 border border-slate-600 rounded-md p-3 text-white disabled:opacity-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
            />
             <div className="flex items-center mt-2">
              <input 
                type="checkbox" 
                id="useCurrentDate"
                checked={useCurrentDate}
                onChange={(e) => setUseCurrentDate(e.target.checked)}
                className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
              />
              <label htmlFor="useCurrentDate" className="ml-2 block text-sm text-slate-300">Calculate to Today</label>
            </div>
          </div>
        </div>

        <div className="text-center mb-8">
          <button 
            onClick={handleCalculate}
            className="px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 ease-in-out"
          >
            Calculate Age
          </button>
        </div>
        
        {error && <p className="text-center text-red-400 mb-4">{error}</p>}

        {calculatedAge && (
          <div className="animate-[fadeIn_0.5s_ease-in-out]">
            <div className="text-center mb-6 border-b border-white/10 pb-6">
                <p className="text-lg text-slate-300">You are</p>
                <p className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 my-2">{calculatedAge.years} Years Old</p>
            </div>
            <h2 className="text-center text-xl font-semibold mb-4 text-slate-200">Exact Age Breakdown</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <ResultCard value={calculatedAge.years} label="Years" />
              <ResultCard value={calculatedAge.months} label="Months" />
              <ResultCard value={calculatedAge.days} label="Days" />
            </div>
            <h2 className="text-center text-xl font-semibold mb-4 text-slate-200">Total Elapsed Time</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                 <div className="bg-indigo-500/10 p-4 rounded-lg text-center border border-indigo-500/20">
                    <p className="text-3xl font-bold text-indigo-300">{calculatedAge.totalDays.toLocaleString()}</p>
                    <p className="text-sm text-slate-300 uppercase tracking-widest">Total Days Lived</p>
                 </div>
                 <div className="bg-pink-500/10 p-4 rounded-lg text-center border border-pink-500/20">
                    <p className="text-3xl font-bold text-pink-300">{(calculatedAge.totalDays * 24).toLocaleString()}</p>
                    <p className="text-sm text-slate-300 uppercase tracking-widest">Total Hours Lived</p>
                 </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default AgeCalculatorTool;