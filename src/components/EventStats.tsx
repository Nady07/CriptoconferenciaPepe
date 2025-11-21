import { useEffect, useRef, useState } from "react";

type Stat = {
  value: number;
  label: string;
  icon: string;
  prefix?: string;
  suffix?: string;
};

const stats: Stat[] = [
  { value: 1000, label: "Participantes Esperados", icon: "bx bx-group" },
  { value: 20, label: "Empresas Asistentes", icon: "bx bx-building" },
  { value: 10, label: "Expositores Internacionales", icon: "bx bx-microphone" },
  { value: 15, label: "Sponsors Corporativos", icon: "bx bx-briefcase-alt" },
];

const EventStats = () => {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="w-full bg-gradient-to-br from-[#111122] via-[#1a1a33] to-[#222244] py-16 px-4 text-white"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0776FE] mb-3 drop-shadow-lg">
          La Criptoconferencia en Números
        </h2>
        <p className="text-[#CCCCFF] text-sm md:text-base max-w-2xl mx-auto">
          El evento más grande de blockchain y criptomonedas en Bolivia que
          reúne a la comunidad crypto, inversores y desarrolladores para
          construir el futuro de la tecnología descentralizada.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-[#1a1a33] border border-[#0769E2]/30 rounded-2xl p-6 shadow-lg hover:shadow-[0_0_30px_rgba(7,105,226,0.3)] hover:border-[#0776FE] transition-all duration-500 transform hover:scale-105 flex flex-col items-center text-center"
            style={{
              animation: visible
                ? `fadeUp 0.8s ease ${index * 0.1}s both`
                : "none",
            }}
          >
            {/* Icono con fondo gradiente */}
            <div className="mb-4 p-4 bg-gradient-to-br from-[#0769E2] to-[#0776FE] rounded-full shadow-lg">
              <i
                className={`${stat.icon} text-2xl text-white drop-shadow-lg`}
              ></i>
            </div>

            {/* Contador */}
            <span className="text-3xl md:text-4xl font-black text-[#FFFFFF] drop-shadow-lg mb-2">
              {stat.prefix || ""}
              {visible ? <Counter end={stat.value} /> : 0}
              {stat.suffix || "+"}
            </span>

            {/* Label */}
            <span className="text-sm font-semibold text-[#0776FE] leading-tight">
              {stat.label}
            </span>
          </div>
        ))}
      </div>

      {/* Información adicional */}
      <div className="max-w-4xl mx-auto mt-12 text-center">
        <div className="bg-[#1a1a33]/50 border border-[#0776FE]/20 rounded-xl p-6">
          <h3 className="text-xl font-bold text-[#FFFFFF] mb-3">
            Impacto Real en la Comunidad Crypto
          </h3>
          <p className="text-[#CCCCFF] text-sm">
            Más de{" "}
            <span className="text-[#0776FE] font-semibold">5,000 personas</span>{" "}
            impactadas a lo largo de nuestras 5 ediciones. Generando
            oportunidades de negocio, networking y educación en el ecosistema
            blockchain boliviano.
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
        
        @keyframes pulseGlow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(7, 105, 226, 0.3);
          }
          50% { 
            box-shadow: 0 0 30px rgba(7, 105, 226, 0.6);
          }
        }
      `}</style>
    </section>
  );
};

const Counter = ({ end }: { end: number }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000; // 2s para animación más suave
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [end]);

  return <>{count}</>;
};

export default EventStats;
