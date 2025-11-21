import { useState, useEffect, useRef } from 'react';

const Allies = [
  { name: "bullish", logo: "../sponsors/bullish.jpeg" },
  { name: "cablock_bo", logo: "../sponsors/cablock_bo.png" },
  { name: "logiPy", logo: "../sponsors/logiPy.png" },
  { name: "ethereum", logo: "../sponsors/ethereum.png" },
  { name: "asobloackchain_bo", logo: "../sponsors/asobloackchain_bo.png" },
  { name: "bitcoin_bo", logo: "../sponsors/bitcoin_bo.png" },
  { name: "comunidadCripto_bo", logo: "../sponsors/comunidadCripto_bo.png" },
];

const AlliesSection = () => {
  const [isPaused, setIsPaused] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!scrollContainerRef.current || isPaused) return;

    const container = scrollContainerRef.current;
    let animationId: number;
    let position = 0;
    const speed = 0.5;

    const animate = () => {
      position -= speed;
      const containerWidth = container.scrollWidth / 3;
      
      if (Math.abs(position) >= containerWidth) {
        position = 0;
      }
      
      container.style.transform = `translateX(${position}px)`;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationId);
  }, [isPaused]);

  return (
    <section className="w-full bg-gradient-to-br from-[#111122] to-[#222244] py-3 px-2 text-white overflow-hidden">
      
      <div className="max-w-6xl mx-auto text-center mb-3">
              <div className="max-w-6xl mx-auto text-center mb-4 sm:mb-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
          Nuestros Aliados
        </h2>
      </div>
      </div>

      <div 
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
      >
        <div 
          ref={scrollContainerRef}
          className="flex gap-2 px-1 select-none"
        >
          {[...Allies, ...Allies, ...Allies].map((partner, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-20 bg-[#1a1a33]/80 border border-[#0769E2]/20 p-3 rounded-xl hover:border-[#0776FE] transition-all duration-300 flex items-center justify-center group cursor-grab"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-12 mx-auto object-contain grayscale-0 transition-all duration-300 group-hover:scale-110 filter brightness-125 pointer-events-none"
                draggable="false"
              />
            </div>
          ))}
        </div>

        <div className="absolute left-0 top-0 w-6 h-full bg-gradient-to-r from-[#111122] to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 w-6 h-full bg-gradient-to-l from-[#111122] to-transparent z-10 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default AlliesSection;