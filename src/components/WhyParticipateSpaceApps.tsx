

const reasonsToParticipate = {
  titulo: "¿Por qué participar en la Criptoconferencia?",
  descripcion:
    "Descubre las ventajas exclusivas de ser parte del evento más importante de blockchain en Bolivia.",
  razones: [
    {
      icon: "bx bx-trending-up",
      titulo: "Oportunidades de Inversión",
      texto:
        "Conoce proyectos innovadores y oportunidades de inversión en etapas tempranas con alto potencial.",
    },
    {
      icon: "bx bx-network-chart",
      titulo: "Networking de Alto Nivel",
      texto:
        "Conecta con inversionistas y líderes de la industria blockchain para tu carrera o negocio.",
    },
    {
      icon: "bx bx-coin-stack",
      titulo: "Educación Especializada",
      texto:
        "Aprende de expertos sobre DeFi, NFTs, trading y las últimas tendencias del mercado crypto.",
    },
    {
      icon: "bx bx-briefcase-alt",
      titulo: "Oportunidades Laborales",
      texto:
        "Accede a empleo en empresas blockchain globales que buscan talento especializado.",
    },
  ],
};

const WhyParticipateCripto = () => {
  return (
    <section className="min-h-screen py-10 px-1 sm:px-8  bg-gradient-to-br from-[#141427] to-[#191932] text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto text-center">
        {/* 🔹 Título principal */}
                <div className="inline-flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
          <span className="text-[#1753e2] text-sm font-semibold uppercase tracking-wide">BENEFICIOS EXCLUSIVOS</span>
          <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
        </div>

       <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          {reasonsToParticipate.titulo}
        </h2>

        {/* 🔹 Descripción */}
        <p className="text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed text-sm sm:text-base px-2">
          {reasonsToParticipate.descripcion}
        </p>

        {/* 🔹 Tarjetas de razones */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 mb-10">
          {reasonsToParticipate.razones.map((r, i) => (
            <div
              key={i}
              className="flex items-start gap-3 sm:gap-4 bg-[#151530]/60 rounded-xl p-4 sm:p-6 border border-white/10 hover:border-blue-400/40 hover:bg-white/5 hover:shadow-[0_0_20px_rgba(0,100,255,0.15)] transition-all duration-300 text-left"
            >
              {/* Icono */}
              <div className="flex-shrink-0 w-10 h-10 sm:w-12 sm:h-12 rounded-md bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                <i className={`${r.icon} text-xl sm:text-2xl text-white`}></i>
              </div>

              {/* Texto */}
              <div className="flex-1">
                <h4 className="text-white font-semibold mb-0.5 sm:mb-1 text-sm sm:text-lg leading-tight">
                  {r.titulo}
                </h4>
                <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                  {r.texto}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* 🔹 Fondo decorativo */}
      <div className="absolute inset-0 -z-10 opacity-[0.06] bg-[radial-gradient(circle_at_50%_50%,#3b82f6_0%,transparent_70%)]"></div>
    </section>
  );
};

export default WhyParticipateCripto;
