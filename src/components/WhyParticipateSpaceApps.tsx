const reasonsToParticipate = {
  titulo: "Ventajas de Participar",
  descripcion:
    "",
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

const WhyParticipateCripto = () => {
  return (
    <section className="py-8 px-4 sm:px-6 bg-gradient-to-br from-[#141427] to-[#191932] text-white relative overflow-hidden">
    
      <div className="max-w-6xl mx-auto text-center">
        {/* Header */}
        <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
          <span className="text-[#1753e2] text-sm font-semibold uppercase tracking-wide">BENEFICIOS EXCLUSIVOS</span>
          <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          {reasonsToParticipate.titulo}
        </h2>
          
          <div className="w-12 h-0.5 bg-gradient-to-r from-[#1753e2] to-[#6769ac] rounded-full mx-auto"></div>
        </div>



        {/* 🔹 Tarjetas de razones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {reasonsToParticipate.razones.map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-3 bg-[#151530]/60 rounded-xl p-3 border border-white/10 hover:border-blue-400/40 hover:bg-white/5 hover:shadow-[0_0_20px_rgba(0,100,255,0.15)] transition-all duration-300 text-left"
            >
              {/* Icono */}
                <div className="flex-shrink-0 w-6 h-6 rounded-md bg-gradient-to-br from-[#06b6d4] to-[#8b5cf6] flex items-center justify-center">
                <i className={`${r.icon} text-xs text-white`}></i>
              </div>

              {/* Texto */}
              <div className="flex-1">
                <h4 className="text-white font-semibold mb-0.5 sm:mb-1 text-sm sm:text-base leading-tight">
                  {r.titulo}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>

    </section>
  );
};

export default WhyParticipateCripto;