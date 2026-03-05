import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, Stars, Gift } from 'lucide-react';
import confetti from 'canvas-confetti';

// --- 1. Realistic CSS Balloon Component ---
const RealisticBalloon = ({ side, color, delay, isBlast = false }) => {
    return (
        <motion.div
            initial={{ y: "110vh", x: isBlast ? `${Math.random() * 100}vw` : "0" }}
            animate={{
                y: "-120vh",
                x: isBlast ? undefined : (side === "left" ? ["0vw", "10vw", "-5vw"] : ["0vw", "-10vw", "5vw"])
            }}
            transition={{
                y: { duration: isBlast ? 4 : 20, repeat: isBlast ? 0 : Infinity, delay, ease: "easeOut" },
                x: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            className={`fixed ${isBlast ? "" : (side === "left" ? "left-10" : "right-10")} z-[60] pointer-events-none`}
        >
            <div className="relative">
                <div className={`w-16 h-20 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] ${color} relative shadow-inner border-t border-white/30`}>
                    <div className="absolute top-3 left-4 w-4 h-6 bg-white/20 rounded-full blur-[1px] rotate-[20deg]" />
                    <div className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[10px] ${color.replace('bg-', 'border-b-')}`} />
                </div>
                <svg className="absolute -bottom-20 left-1/2 -translate-x-1/2 overflow-visible" width="20" height="80">
                    <path d="M 10 0 Q 20 20 10 40 T 10 80" fill="transparent" stroke="rgba(100, 100, 100, 0.3)" strokeWidth="1" />
                </svg>
            </div>
        </motion.div>
    );
};

function App() {
    const [blastBalloons, setBlastBalloons] = useState([]);
    const colors = ['bg-pink-400', 'bg-purple-400', 'bg-blue-400', 'bg-yellow-400', 'bg-rose-400', 'bg-cyan-400'];

    const photos = [
        { src: "/image/bd1.jpg", label: "Secret HI-WI 💖", description: "Kuch yaad aya?? Use din humne kitni Masti kari thi, Or kitne Pagal hore the!!", rotate: -3 },
        { src: "/image/bd2.jpg", label: "Science Messium 🦕", description: "Iska to yaad hi hoga tujhe, Jab Hum Niche Dinosaur wale mai gye the!!", rotate: 3 },
        { src: "/image/bd3.jpg", label: "Wildest Memories ✨", description: "Ye jb Shcool mai thi, Tu or us time hehehehe😁", rotate: -2 },
        { src: "/image/bd4.jpg", label: "Reel Task😋", description: "Jb meow meow wala trend chala tha tb!!!", rotate: 5 },
        { src: "/image/bd5.jpg", label: "Partner in Crime 🥂", description: "Iske liye mere pass koi Pic nhi hai!!,But jo crimes kiye hai wo sirf tujhe or mujhe pta hai😁😁", rotate: 5 },
    ];

    const handleSurprise = () => {
        confetti({
            particleCount: 150,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#ff69b4', '#9370db', '#87ceeb']
        });

        const newBalloons = Array.from({ length: 20 }).map((_, i) => ({
            id: Date.now() + i,
            color: colors[Math.floor(Math.random() * colors.length)],
            delay: Math.random() * 2
        }));
        setBlastBalloons(newBalloons);

        setTimeout(() => setBlastBalloons([]), 7000);
    };

    return (
        <div className="min-h-screen font-sans selection:bg-pink-200 overflow-x-hidden bg-[#fff5f7] relative">

            <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cubes.png")' }} />

            <RealisticBalloon side="left" color="bg-red-400" delay={0} />
            <RealisticBalloon side="right" color="bg-blue-400" delay={3} />
            <RealisticBalloon side="left" color="bg-pink-400" delay={6} />
            <RealisticBalloon side="right" color="bg-purple-400" delay={9} />

            <AnimatePresence>
                {blastBalloons.map((b) => (
                    <RealisticBalloon key={b.id} color={b.color} delay={b.delay} isBlast={true} />
                ))}
            </AnimatePresence>

            {/* 1. HERO SECTION */}
            <section className="h-screen flex flex-col items-center justify-center p-6 text-center relative z-10">
                <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-10 rounded-[3rem] bg-white/40 backdrop-blur-lg border border-white/60 shadow-2xl">
                    <Stars className="mx-auto text-pink-400 mb-4 animate-spin-slow" size={40} />
                    <h1 className="text-6xl md:text-8xl font-serif italic text-pink-600 mb-4 leading-tight">
                        Happy Birthday<br />
                        <span className='block text-7xl md:text-9xl text-pink-600 mt-6 drop-shadow-lg font-bold'>Kuchaad!</span>
                    </h1>
                    <p className="text-lg tracking-[0.3em] text-gray-700 uppercase font-light">Scroll for our memories</p>
                </motion.div>

                {/* --- ADDED: KEEP SCROLLING INDICATOR --- */}
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="absolute bottom-10 text-pink-500 flex flex-col items-center"
                >
                    <p className="text-lg mb-2 font-serif italic">Keep Scrolling</p>
                    <div className="w-[1px] h-12 bg-pink-400 mx-auto" />
                </motion.div>
            </section>

            {/* 2. POLAROID GALLERY */}
            <section className="py-20 px-4 space-y-48 relative z-10">
                {photos.map((photo, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 100 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex flex-col items-center">
                        <motion.div
                            style={{ rotate: `${photo.rotate}deg` }}
                            whileHover={{ scale: 1.05, rotateY: i % 2 === 0 ? 15 : -15, rotateX: 5 }}
                            className="bg-white p-4 pb-12 shadow-2xl relative border border-gray-100 cursor-pointer max-w-[350px] md:max-w-[450px]"
                        >
                            <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-28 h-10 bg-pink-100/60 backdrop-blur-sm -rotate-2 border-x border-pink-200/20" />

                            <img src={photo.src} alt="Memory" className="w-full aspect-square object-cover" onError={(e) => e.target.src = `https://picsum.photos/seed/${i + 50}/600/600`} />

                            <p className="text-3xl md:text-4xl mt-8 text-center text-gray-800 font-serif italic font-bold">
                                {photo.label}
                            </p>

                            <p className="text-lg md:text-xl mt-4 text-center text-gray-600 font-serif italic leading-relaxed px-2">
                                {photo.description}
                            </p>
                        </motion.div>
                    </motion.div>
                ))}
            </section>

            {/* 3. FINAL SCRAPBOOK MESSAGE */}
            <section className="min-h-screen flex items-center justify-center p-6 pb-32 relative z-10">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-lg bg-[#fefdf7] p-12 shadow-2xl border-t-[12px] border-pink-400 rounded-3xl relative"
                >
                    <div className="absolute -top-10 -right-6 bg-white p-4 rounded-2xl shadow-lg rotate-12">
                        <Heart className="text-pink-500 fill-pink-500" size={32} />
                    </div>
                    <h2 className="text-5xl md:text-6xl text-pink-600 mb-8 font-serif italic">Ye Apke Liye Kuchaad,</h2>
                    <div className="space-y-6 text-xl font-light text-gray-700 italic leading-relaxed">
                        <p>Another year of being the most annoying yet amazing person I know!</p>
                        <p>Thanks for all the memories!! mujhe dene ke liye. <br /><br /> Mere pass zyda kuch to ni hai kehne ke liye but Jo bhi tune ab tk kiya mere liye uske liye thanks!! Baki zyda yaha na kehte hue Snap pr likh dera hu!!!. <br /><br />
                            Thank you for being on my side</p>
                    </div>
                    <div className="mt-12 pt-8 border-t border-pink-100 flex items-center justify-between">
                        <p className="text-4xl text-pink-500 underline decoration-pink-200 font-serif italic">Your Kutta</p>
                        <Gift className="text-pink-400 animate-bounce" size={40} />
                    </div>
                </motion.div>
            </section>

            {/* SURPRISE BUTTON */}
            <motion.button
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSurprise}
                className="fixed bottom-10 right-10 w-20 h-20 bg-pink-500 text-white rounded-full shadow-2xl flex items-center justify-center z-[100] group"
            >
                <Sparkles size={32} className="group-hover:animate-ping" />
            </motion.button>

        </div>
    );
}

export default App;