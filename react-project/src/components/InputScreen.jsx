import React from 'react';

export default function InputScreen({ setName, handleReveal }) {
  return (
    <div className="glass p-10 md:p-14 rounded-[50px] shadow-2xl z-100 w-[92%] max-w-lg text-center border-white/50 animate-in fade-in">
      <p className="text-pink-500 font-bold tracking-widest uppercase mb-2 text-sm">Holi 2026</p>
      <h1 className="text-5xl md:text-7xl font-black mb-8 bg-linear-to-br from-pink-400 to-orange-400 bg-clip-text text-transparent">
        Aesthetic Wish
      </h1>
      <input
        type="text"
        placeholder="Type Name..."
        className="w-full bg-white/10 border-b-2 border-white/20 p-4 mb-10 outline-none focus:border-pink-500 text-center text-xl text-white transition-all"
        onChange={(e) => setName(e.target.value)}
      />
      <button
        onClick={handleReveal}
        className="w-full py-5 rounded-full bg-linear-to-r from-pink-500 to-orange-400 text-white font-bold text-lg uppercase tracking-wider"
      >
        Splash Colors 🎨
      </button>
    </div>
  );
}