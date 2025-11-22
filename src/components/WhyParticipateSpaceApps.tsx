const reasonsToParticipate = {
  titulo: "Ventajas de Participar",
  descripcion: "",
  razones: [
    {
      icon: "bx bx-network-chart",
      titulo: "Networking de Alto Nivel",
    },
    {
      icon: "bx bx-book-open",
      titulo: "Educación Especializada",
    },
    {
      icon: "bx bx-briefcase",
      titulo: "Oportunidades Laborales",
    },
    {
      icon: "bx bx-cog",
      titulo: "Talleres Prácticos",
    },
  ],
};

import { useState } from "react";

const WhyParticipateCripto = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  return (
    <section className="py-4 px-3 sm:px-6 bg-gradient-to-br from-[#141427] to-[#191932] text-white relative overflow-visible">
      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <div className="text-center mb-4 relative overflow-visible">
          {/* decorative dots (absolute, no layout space) */}
          {/* <div
            aria-hidden="true"
            className="absolute left-1/2 -top-3 transform -translate-x-1/2 z-20 flex items-center gap-2 pointer-events-none"
          >
            <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
          </div> */}

          <h2 className="text-2xl sm:text-3xl font-bold text-white mt-2 mb-2">
            {reasonsToParticipate.titulo}
          </h2>
        </div>

        {/* 🔹 Tarjetas de razones: siempre 2 columnas para obtener 2x2 (izq/der) en todos los tamaños */}
        <div className="max-w-4xl mx-auto py-3 mt-3">
          <div className="grid grid-cols-2 gap-4">
            {reasonsToParticipate.razones.map((r, i) => (
              <div
                key={i}
                role="button"
                tabIndex={0}
                aria-pressed={selectedIndex === i}
                onClick={() => setSelectedIndex(selectedIndex === i ? null : i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedIndex(selectedIndex === i ? null : i);
                  }
                }}
                className={`group flex items-center gap-3 bg-[#0f1325]/55 rounded-xl p-2 border border-[#232643] transition-transform duration-200 transform ${selectedIndex === i ? "-translate-y-0.5 shadow-2xl ring-2 ring-[#1753e2]/30 bg-[#0f1630]/70" : "hover:-translate-y-1 hover:shadow-lg"} cursor-pointer`}
              >
                {/* Icono a la izquierda */}
                <div
                  className={`flex-shrink-0 w-8 h-8 md:w-9 md:h-9 rounded-md bg-gradient-to-br from-[#06b6d4] to-[#8b5cf6] flex items-center justify-center transform transition-transform duration-200 ${selectedIndex === i ? "scale-110" : "group-hover:scale-110"}`}
                >
                  <i
                    className={`${r.icon} text-sm md:text-base text-white`}
                  ></i>
                </div>

                {/* Texto */}
                <div className="w-full">
                  <h4
                    className={`text-white font-semibold mb-0 text-sm md:text-sm leading-tight text-left ${selectedIndex === i ? "text-[#E6F0FF]" : ""}`}
                  >
                    {r.titulo}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyParticipateCripto;
