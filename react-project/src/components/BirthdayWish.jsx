// import React from 'react';
// import { Heart, Stars, Camera } from 'lucide-react';
// import { motion } from 'framer-motion';

// export default function BirthdayWish() {
//   return (
//     <div className="relative min-h-screen w-full flex flex-col items-center justify-center p-4 overflow-hidden">
      
//       {/* Background Aesthetic Blobs */}
//       <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" />
//       <div className="absolute top-0 -right-4 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000" />
//       <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000" />

//       {/* Main Glass Card */}
//       <motion.div 
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         className="relative z-10 max-w-2xl w-full bg-white/40 backdrop-blur-xl border border-white/20 rounded-[2.5rem] p-8 md:p-12 shadow-2xl"
//       >
//         <div className="text-center space-y-6">
//           <div className="flex justify-center space-x-2 text-pink-500">
//             <Stars className="animate-pulse" />
//             <Heart fill="currentColor" />
//             <Stars className="animate-pulse" />
//           </div>

//           <h1 className="text-5xl md:text-7xl font-handwriting text-gray-800">
//             Happy Birthday, Bestie!
//           </h1>

//           {/* Polaroid Image Placeholder */}
//           <motion.div 
//             whileHover={{ rotate: 0, scale: 1.05 }}
//             className="mx-auto w-64 bg-white p-3 pb-10 shadow-lg -rotate-3 border border-gray-100 mt-8"
//           >
//             <div className="aspect-square bg-gray-200 overflow-hidden">
//               {/* Replace with your friend's photo path */}
//               <img 
//                 src="/friend-photo.jpg" 
//                 alt="My Best Friend" 
//                 className="w-full h-full object-cover"
//                 onError={(e) => e.target.src = "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?q=80&w=1000&auto=format&fit=crop"}
//               />
//             </div>
//             <p className="font-handwriting text-2xl text-gray-600 mt-4 italic">Our favorite memory ✨</p>
//           </motion.div>

//           <p className="text-lg text-gray-700 leading-relaxed font-light">
//             To the person who makes every day feel like a celebration. Thank you for the endless laughs, the late-night talks, and for always being you. Here’s to another year of chaos and magic!
//           </p>

//           <button 
//             onClick={() => alert("Check your messages for a surprise! 🎁")}
//             className="mt-6 px-8 py-3 bg-gradient-to-r from-pink-400 to-purple-400 text-white rounded-full font-bold shadow-lg hover:shadow-pink-200 hover:scale-105 transition-all"
//           >
//             Open Your Gift
//           </button>
//         </div>
//       </motion.div>

//       {/* Floating Decorative Icons */}
//       <div className="absolute bottom-10 right-10 animate-float opacity-50">
//         <Camera size={48} className="text-purple-400" />
//       </div>
//     </div>
//   );
// }