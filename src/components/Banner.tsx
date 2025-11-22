import { useState, useEffect, useRef } from "react";

// ======= SVG Animados =======
// const BitcoinSVG = () => (
//   <svg
//     className="absolute bottom-10 left-8 w-20 opacity-70 animate-float pointer-events-none select-none z-10"
//     viewBox="0 0 80 80"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     aria-hidden="true"
//   >
//     <defs>
//       <linearGradient id="bitcoinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//         <stop offset="0%" stopColor="#f7931a" />
//         <stop offset="100%" stopColor="#ffb45c" />
//       </linearGradient>
//       <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
//         <feGaussianBlur stdDeviation="3" result="blur" />
//         <feComposite in="SourceGraphic" in2="blur" operator="over" />
//       </filter>
//     </defs>
//     <circle
//       cx="40"
//       cy="40"
//       r="35"
//       stroke="url(#bitcoinGradient)"
//       strokeWidth="1.5"
//       fill="none"
//       filter="url(#glow)"
//     />
//     <path
//       d="M50 32c0-8-7-11-15-11V15h-5v6h-4v-6h-5v6h-6v5h6v16h-6v5h6v8h5v-8h4v8h5v-8c9 0 16-4 16-13zm-15 11V26c5 0 8 2 8 6s-3 6-8 6zm0 11v-8c6 0 9 2 9 6s-3 6-9 6z"
//       fill="url(#bitcoinGradient)"
//       opacity="0.9"
//     />
//   </svg>
// );

const EthereumSVG = () => (
  <svg
    className="absolute top-20 right-10 w-16 opacity-70 animate-float-delayed pointer-events-none select-none z-10"
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="ethereumGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#627eea" />
        <stop offset="100%" stopColor="#8a9df0" />
      </linearGradient>
      <filter id="ethGlow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="2" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <path
      d="M40 8 L52 32 L40 72 L28 32 Z"
      stroke="url(#ethereumGradient)"
      strokeWidth="2"
      fill="none"
      filter="url(#ethGlow)"
    />
    <path
      d="M40 8 L28 32 L40 40 Z"
      fill="url(#ethereumGradient)"
      opacity="0.6"
    />
    <path
      d="M40 8 L52 32 L40 40 Z"
      fill="url(#ethereumGradient)"
      opacity="0.8"
    />
  </svg>
);

// const BlockchainSVG = () => (
//   <svg
//     className="absolute top-1/3 left-1/4 w-16 opacity-60 animate-pulse-slow pointer-events-none select-none z-10"
//     viewBox="0 0 60 60"
//     fill="none"
//     xmlns="http://www.w3.org/2000/svg"
//     aria-hidden="true"
//   >
//     <defs>
//       <linearGradient id="chainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
//         <stop offset="0%" stopColor="#2a2f6b" />
//         <stop offset="100%" stopColor="#3a3f8a" />
//       </linearGradient>
//     </defs>
//     <rect
//       x="10"
//       y="10"
//       width="40"
//       height="40"
//       rx="6"
//       stroke="url(#chainGradient)"
//       strokeWidth="1.5"
//       fill="none"
//     />
//     <rect
//       x="15"
//       y="15"
//       width="10"
//       height="10"
//       rx="2"
//       fill="url(#chainGradient)"
//       opacity="0.7"
//     />
//     <rect
//       x="35"
//       y="15"
//       width="10"
//       height="10"
//       rx="2"
//       fill="url(#chainGradient)"
//       opacity="0.7"
//     />
//     <rect
//       x="15"
//       y="35"
//       width="10"
//       height="10"
//       rx="2"
//       fill="url(#chainGradient)"
//       opacity="0.7"
//     />
//     <rect
//       x="35"
//       y="35"
//       width="10"
//       height="10"
//       rx="2"
//       fill="url(#chainGradient)"
//       opacity="0.7"
//     />
//   </svg>
// );

// ======= Estrellas parpadeantes =======


const Stars = () => {
  const starCount = 20;
  // Generar posiciones una sola vez para evitar que cambien en cada render
  const starsRef = useRef<
    { id: number; top: number; left: number; size: number; delay: number; duration: number }[]
  >();

  if (!starsRef.current) {
    starsRef.current = Array.from({ length: starCount }, (_, i) => ({
      id: i,
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 1.5 + 0.5,
      delay: Math.random() * 4,
      duration: Math.random() * 2 + 2,
    }));
  }

  return (
    <>
      {starsRef.current.map((star: { id: number; top: number; left: number; size: number; delay: number; duration: number }) => {
        const { id, top, left, size, delay, duration } = star;
        return (
          <div
            key={id}
            className="absolute bg-white rounded-full animate-starTwinkle"
            style={{
              top: `${top}%`,
              left: `${left}%`,
              width: `${size}px`,
              height: `${size}px`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
              opacity: 0.4,
              pointerEvents: "none",
              zIndex: 5,
            }}
            aria-hidden="true"
          />
        );
      })}
    </>
  );
};

// ======= Estadísticas =======
const stats = [
  { number: "+3000", label: "Asistentes" },
  { number: "+40", label: "Expositores" },
  { number: "+50", label: "Empresas" },
  { number: "+50", label: "Sponsors" },
];

const StatsCarousel = () => {
  // Eliminamos el estado activeIndex ya que no se usa en la versión actual
  return (
    <div className="w-full mt-4">
      {/* Desktop Grid */}
      <div className="hidden sm:grid grid-cols-4 gap-4 text-center max-w-2xl mx-auto">
        {stats.map((stat, i) => (
          <div key={i}>
            <div className="text-xl font-bold text-[#ffffff]">
              {stat.number}
            </div>
            <div className="text-xs text-white/70">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Mobile Grid - Versión simplificada sin carousel */}
      <div className="sm:hidden w-full max-w-xs mx-auto">
        <div className="grid grid-cols-4 gap-4">
          {stats.map((stat, i) => (
            <div key={i} className="flex flex-col items-center p-2">
              <div className="text-lg font-bold text-[#f4f4f4]">
                {stat.number}
              </div>
              <div className="text-xs text-white/70">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ======= Banner Principal =======
const Banner = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Countdown
  useEffect(() => {
    const targetDate = new Date("2025-12-06T08:00:00-04:00").getTime();
    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;
      if (distance <= 0) {
        clearInterval(interval);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }
      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Video autoplay - función corregida
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch((error) => {
        console.log("Autoplay prevented:", error);
      });
    }
  }, []);

  return ( //aqui se cambia el tamaño de la pantalla del celular
    <section className="relative flex items-center justify-center min-h-[82vh] px-4 pt-16 pb-8 sm:px-6 sm:pt-20 sm:pb-12 lg:pt-12 lg:pb-10 overflow-hidden bg-[#111122]">
      {/* Video de fondo */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        role="presentation"
        tabIndex={-1}
        >
        <source src="/video/modelo3d.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-gradient-to-br from-[#111122]/70 via-[#1a1a33]/50 to-[#222244]/60 z-0"></div>

      <Stars />
      {/* <BitcoinSVG /> */}
      <EthereumSVG />
      {/* <BlockchainSVG /> */}

      {/* Contenido */} {/* Contenido modificacion en gap para quitar espacios */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-10 mt-10 md:mt-12 lg:mt-14">
        {/* Izquierda */}
        <div className="lg:w-2/3 text-center lg:text-left p-1 lg:p-1">
          {/* Logo centrado y responsive */}
          <div className="w-full flex justify-center mb-4 -mt-2 sm:-mt-6 md:-mt-8 lg:mt-0">
            <img
              src="/logo/logo.png"
              alt="Logo Criptoconferencia"
              className="w-48 sm:w-44 md:w-52 lg:w-64 xl:w-72 object-contain mx-auto"
              loading="eager"
            />
          </div>

          {/* Título principal (6ta Edición + Criptoconferencia) */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#f9f9ff] leading-tight mb-4 mt-12 lg:mt-4">
            6ta Edición
            <br />
          </h1>

          {/* Texto descriptivo pequeño debajo del título */}
          <p className="text-[#8b8df2] text-sm sm:text-base font-medium uppercase tracking-[0.12em] mb-2">
            El Evento cripto mas importante
          </p>

          {/* Ciudad */}
          <h2 className="text-lg sm:text-xl font-semibold text-white uppercase tracking-[0.08em] mb-3 opacity-90">
            La Paz
          </h2>

          {/* Fechas */}
          <div className="mb-4">
            <p className="text-sm sm:text-base font-medium">
              <span className="text-[#e1e2fb]">6 de diciembre</span>
              <span className="text-[#fdeeee]">
                {" "}
                — Campo ferial Chuquiago Marka
              </span>
            </p>
          </div>

          {/* Botones */}
          <div className="flex flex-col sm:flex-row gap-2 mb-4 justify-center lg:justify-start">
            <a
              href="https://eventos.clicketplus.com/evento/criptoconferencia"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-[#2a2f6b] to-[#3a3f8a] text-white font-medium rounded-lg hover:scale-105 transition-transform duration-300 text-sm sm:text-base"
            >
              Comprar Entrada
            </a>
            <a
              href="#streaming"
              className="inline-flex items-center justify-center gap-2 px-5 py-2 sm:px-6 sm:py-3 bg-gradient-to-r from-[#1a1e49] to-[#2a2f6b] text-white/80 font-medium rounded-lg hover:scale-105 transition-transform duration-300 text-sm sm:text-base"
            >
              Mirar Streaming
            </a>
          </div>

          {/* Estadísticas */}
          <StatsCarousel />
        </div>

        {/* Derecha - Countdown - Siempre centrado y más compacto */}
        <div className="lg:w-1/3 flex justify-center p-2 lg:p-4 mt-2 lg:mt-0">
          <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-xs">
            {[
              { label: "Días", value: timeLeft.days },
              { label: "Horas", value: timeLeft.hours },
              { label: "Min", value: timeLeft.minutes },
              { label: "Seg", value: timeLeft.seconds },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-2 hover:border-[#8b8df2]/30 transition-all duration-300"
              >
                <span className="text-lg sm:text-xl font-bold text-white mb-1">
                  {String(value).padStart(2, "0")}
                </span>
                <span className="text-[10px] sm:text-xs font-medium uppercase tracking-wider text-[#8b8df2]">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {0%,100%{transform:translateY(0) rotate(0deg);}33%{transform:translateY(-8px) rotate(0.5deg);}66%{transform:translateY(-4px) rotate(-0.5deg);}}
        .animate-float{animation:float 8s ease-in-out infinite;}
        .animate-float-delayed{animation:float 9s ease-in-out infinite 1s;}

        @keyframes pulse-slow{0%,100%{opacity:0.5;transform:scale(1);}50%{opacity:0.7;transform:scale(1.02);}}
        .animate-pulse-slow{animation:pulse-slow 6s ease-in-out infinite;}

        @keyframes starTwinkle{0%,100%{opacity:0.3;transform:scale(1);}50%{opacity:0.6;transform:scale(1.1);}}
        .animate-starTwinkle{animation:starTwinkle 3s ease-in-out infinite;}
      `}</style>
    </section>
  );
};

export default Banner;
