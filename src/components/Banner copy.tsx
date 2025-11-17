import { useState, useEffect, useRef } from "react";

// ======= COMPONENTES SVG MEJORADOS =======
const BitcoinSVG = () => (
  <svg
    className="absolute bottom-10 left-8 w-20 opacity-70 animate-float pointer-events-none select-none z-10"
    viewBox="0 0 80 80"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="bitcoinGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#f7931a" />
        <stop offset="100%" stopColor="#ffb45c" />
      </linearGradient>
      <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feComposite in="SourceGraphic" in2="blur" operator="over" />
      </filter>
    </defs>
    <circle cx="40" cy="40" r="35" stroke="url(#bitcoinGradient)" strokeWidth="1.5" fill="none" filter="url(#glow)" />
    <path
      d="M50 32c0-8-7-11-15-11V15h-5v6h-4v-6h-5v6h-6v5h6v16h-6v5h6v8h5v-8h4v8h5v-8c9 0 16-4 16-13zm-15 11V26c5 0 8 2 8 6s-3 6-8 6zm0 11v-8c6 0 9 2 9 6s-3 6-9 6z"
      fill="url(#bitcoinGradient)"
      opacity="0.9"
    />
  </svg>
);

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

const BlockchainSVG = () => (
  <svg
    className="absolute top-1/3 left-1/4 w-16 opacity-60 animate-pulse-slow pointer-events-none select-none z-10"
    viewBox="0 0 60 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="chainGradient" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#2a2f6b" />
        <stop offset="100%" stopColor="#3a3f8a" />
      </linearGradient>
    </defs>
    <rect x="10" y="10" width="40" height="40" rx="6" stroke="url(#chainGradient)" strokeWidth="1.5" fill="none" />
    <rect x="15" y="15" width="10" height="10" rx="2" fill="url(#chainGradient)" opacity="0.7" />
    <rect x="35" y="15" width="10" height="10" rx="2" fill="url(#chainGradient)" opacity="0.7" />
    <rect x="15" y="35" width="10" height="10" rx="2" fill="url(#chainGradient)" opacity="0.7" />
    <rect x="35" y="35" width="10" height="10" rx="2" fill="url(#chainGradient)" opacity="0.7" />
  </svg>
);

const Stars = () => {
  const starCount = 20;
  const stars = Array.from({ length: starCount }, (_, i) => ({
    id: i,
    top: Math.random() * 100,
    left: Math.random() * 100,
    size: Math.random() * 1.5 + 0.5,
    delay: Math.random() * 4,
    duration: Math.random() * 2 + 2,
  }));

  return (
    <>
      {stars.map(({ id, top, left, size, delay, duration }) => (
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
      ))}
    </>
  );
};

// ======= COMPONENTE PRINCIPAL MEJORADO =======
const Banner = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Fecha objetivo: 30 de noviembre de 2024
  useEffect(() => {
    const targetDate = new Date("2024-11-30T08:00:00-04:00").getTime();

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
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Reproducir video en bucle
  useEffect(() => {
    const playVideo = async () => {
      if (videoRef.current) {
        try {
          await videoRef.current.play();
        } catch (error) {
          console.log("Auto-play bloqueado:", error);
        }
      }
    };

    playVideo();
  }, []);

  return (
    <section
      id="home"
      className="relative flex items-center justify-center min-h-screen px-4 py-8 sm:px-6 sm:py-12 overflow-hidden"
      style={{ backgroundColor: '#111122' }}
    >
      {/* Video de fondo con menos opacidad */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover z-0 opacity-50"
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src="/video/modelo3d.mp4" type="video/mp4" />
      </video>

      {/* Overlay más sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#111122]/70 via-[#1a1a33]/50 to-[#222244]/60 z-0"></div>

      <Stars />
      <BitcoinSVG />
      <EthereumSVG />
      <BlockchainSVG />

      {/* Contenido principal - Todo a la izquierda */}
      <div className="relative z-10 w-full max-w-6xl mx-auto">
        <div className="flex flex-col lg:flex-row items-start justify-between gap-8">
          
          {/* Sección izquierda - Información principal */}
          <div className="lg:w-2/3 text-left p-4 lg:p-8">
            <div className="mb-8">
              <p className="text-[#8b8df2] text-sm font-medium uppercase tracking-[0.15em] mb-4">
                El Evento Blockchain Más Esperado
              </p>
              
              <h2 className="text-xl sm:text-2xl font-semibold text-white uppercase tracking-[0.08em] mb-3 opacity-90">
                Santa Cruz de la Sierra
              </h2>
              
              <h1 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight mb-4">
                V Edición<br />
                <span className="bg-gradient-to-r from-[#8b8df2] to-[#6b6de8] text-transparent bg-clip-text">
                  Criptoconferencia
                </span>
              </h1>
            </div>

            <div className="mb-8">
              <div className="w-20 h-0.5 bg-gradient-to-r from-[#8b8df2] to-transparent rounded-full mb-4"></div>
              
              <p className="text-base font-medium text-[#8b8df2] mb-2">
                30 de Noviembre 2024
              </p>
              
              <p className="text-sm text-white/70">
                Centro de Convenciones Fexpocruz
              </p>
            </div>

            {/* Botones de acción */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <a
                href="https://forms.gle/criptoregistro"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#2a2f6b] to-[#3a3f8a] text-white font-medium rounded-lg hover:from-[#3a3f8a] hover:to-[#4a4f9a] transition-all duration-300 text-sm border border-[#3a3f8a] hover:border-[#4a4f9a] hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Reserva tu Cupo
              </a>
              <a
                href="#streaming"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#1a1e49] to-[#2a2f6b] text-white/80 font-medium rounded-lg hover:text-white hover:from-[#2a2f6b] hover:to-[#3a3f8a] transition-all duration-300 text-sm border border-[#2a2f6b] hover:border-[#3a3f8a] hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Mirar Streaming
              </a>
            </div>

            {/* Estadísticas */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-md">
              <div className="text-left">
                <div className="text-lg font-bold text-[#8b8df2]">1000+</div>
                <div className="text-xs text-white/60">Participantes</div>
              </div>
              <div className="text-left">
                <div className="text-lg font-bold text-[#8b8df2]">20+</div>
                <div className="text-xs text-white/60">Empresas</div>
              </div>
              <div className="text-left">
                <div className="text-lg font-bold text-[#8b8df2]">10+</div>
                <div className="text-xs text-white/60">Expositores</div>
              </div>
              <div className="text-left">
                <div className="text-lg font-bold text-[#8b8df2]">15+</div>
                <div className="text-xs text-white/60">Sponsors</div>
              </div>
            </div>
          </div>

          {/* Sección derecha - Countdown */}
          <div className="lg:w-1/3 flex flex-col items-center justify-center p-4 lg:p-8">
            
            {/* Countdown Timer */}
            <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full max-w-xs">
              {[
                { label: "Días", value: timeLeft.days },
                { label: "Horas", value: timeLeft.hours },
                { label: "Min", value: timeLeft.minutes },
                { label: "Seg", value: timeLeft.seconds },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex flex-col items-center justify-center bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-3 hover:border-[#8b8df2]/30 transition-all duration-300"
                >
                  <span className="text-xl sm:text-2xl font-bold text-white mb-1">
                    {String(value).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-[#8b8df2]">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          33% { transform: translateY(-8px) rotate(0.5deg); }
          66% { transform: translateY(-4px) rotate(-0.5deg); }
        }
        .animate-float {
          animation: float 8s ease-in-out infinite;
        }
        .animate-float-delayed {
          animation: float 9s ease-in-out infinite 1s;
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.02); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 6s ease-in-out infinite;
        }
        @keyframes starTwinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.6; transform: scale(1.1); }
        }
        .animate-starTwinkle {
          animation: starTwinkle 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Banner;