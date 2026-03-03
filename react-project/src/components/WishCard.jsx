import React from 'react';

export default function WishCard({ data, clouds, setShow }) {
  return (
    <div className="relative flex flex-col items-center px-4 w-full max-w-2xl">
      {/* THE SMOKE LAYER */}
      <div className="absolute inset-0 pointer-events-none z-50">
        {clouds.map((cloud) => (
          <div
            key={cloud.id}
            className="absolute animate-smoke-random rounded-full opacity-0"
            style={{
              backgroundColor: cloud.color,
              '--x-start': cloud.xStart, '--y-start': cloud.yStart,
              '--x-end': cloud.xEnd, '--y-end': cloud.yEnd,
              '--duration': cloud.duration,
              '--max-opacity': cloud.maxOpacity,
              width: cloud.size, height: cloud.size,
              animationDelay: `${cloud.delay}s`
            }}
          ></div>
        ))}
      </div>

      {/* THE MAIN CONTENT */}
      <div className="z-10 flex flex-col items-center animate-in fade-in duration-700 w-full">
        <div className="relative mb-10 group w-full flex justify-center">
          {/* Background Glow */}
          <div className={`absolute -inset-10 bg-linear-to-r ${data.theme} rounded-full blur-3xl opacity-20 animate-pulse`}></div>

          {/* IMAGE CONTAINER: Changed from fixed h-56 to max-h for flexibility */}
          <div className="relative w-full max-w-[320px] md:max-w-420px bg-white/5 rounded-[40px] border-4 border-white/20 shadow-2xl overflow-hidden rotate-2 group-hover:rotate-0 transition-all duration-700">
            <img
              src={data.image}
              alt={data.name}
              /* object-contain: Text kategi nahi, puri image dikhegi.
                 h-auto + max-h: Image apni original shape (ratio) barkarar rakhegi.
              */
              className="w-full h-auto max-h-500px object-contain block shadow-inner p-1"
            />
          </div>
        </div>

        <h2 className={`text-5xl md:text-7xl font-black text-center leading-tight mb-8 bg-linear-to-r ${data.theme} bg-clip-text text-transparent`}>
          Happy Holi, {data.name}!
        </h2>

        <div className="glass px-8 py-8 md:px-12 md:py-10 rounded-[40px] w-full text-center shadow-2xl border-white/20">
          <p className="text-white text-xl md:text-2xl leading-relaxed font-semibold italic">
            "{data.msg}"
          </p>
        </div>

        <button
          onClick={() => setShow(false)}
          className="mt-10 text-white/50 hover:text-white font-bold uppercase tracking-widest text-xs transition-colors"
        >
          ← Back
        </button>
      </div>
    </div>
  );
}