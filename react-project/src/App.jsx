import React, { useState } from 'react';
import { friendsData } from './data/friends';
import InputScreen from './components/InputScreen';
import WishCard from './components/WishCard';

export default function App() {
  const [name, setName] = useState("");
  const [data, setData] = useState(null);
  const [show, setShow] = useState(false);
  const [clouds, setClouds] = useState([]);

  const handleReveal = () => {
    const inputValue = name.toLowerCase().trim();

    // 1. Direct match (Checks if inputValue is a key like "snehu" or "sneha sharma")
    let friend = friendsData[inputValue];

    // 2. Flexible match (If they type "Sneha Ji", it finds "sneha" in the keys)
    if (!friend) {
      const foundKey = Object.keys(friendsData).find(key =>
        inputValue.includes(key) || key.includes(inputValue)
      );
      if (foundKey) {
        friend = friendsData[foundKey];
      }
    }

    // 3. The final data to show
    const finalData = friend || {
      name: name,
      image: "https://cdn-icons-png.flaticon.com/512/4605/4605019.png",
      msg: "Wishing you a Holi filled with the sweet melodies of laughter!",
      theme: "from-orange-500 to-yellow-500"
    };
    // --- SMART SEARCH LOGIC END ---

    const smokePalette = ['#FF1493', '#FF4500', '#FFD700', '#32CD32', '#00BFFF', '#8A2BE2'];

    const newClouds = Array.from({ length: 22 }).map((_, i) => {
      const side = Math.floor(Math.random() * 4);
      let xStart, yStart;

      if (side === 0) { xStart = '-100vw'; yStart = `${Math.random() * 100}vh`; }
      else if (side === 1) { xStart = '100vw'; yStart = `${Math.random() * 100}vh`; }
      else if (side === 2) { xStart = `${Math.random() * 100}vw`; yStart = '-100vh'; }
      else { xStart = `${Math.random() * 100}vw`; yStart = '100vh'; }

      return {
        id: i,
        color: smokePalette[Math.floor(Math.random() * smokePalette.length)],
        xStart, yStart,
        xEnd: `${Math.random() * 100 - 50}vw`,
        yEnd: `${Math.random() * 100 - 50}vh`,
        delay: Math.random() * 1.5,
        duration: `${1.5 + Math.random() * 1.5}s`,
        maxOpacity: 0.3 + Math.random() * 0.2,
        size: `${Math.random() * 200 + 250}px`,
      };
    });

    setClouds(newClouds);
    setData(finalData); // Using the result of our smart search
    setShow(true);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-serif bg-[#1a1a1a]">
      {!show ? (
        <InputScreen setName={setName} handleReveal={handleReveal} />
      ) : (
        <WishCard data={data} clouds={clouds} setShow={setShow} />
      )}
    </div>
  );
}