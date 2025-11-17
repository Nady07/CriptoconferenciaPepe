const organizadores = {
  titulo: "Organizadores",
  organizadores: [
    {
      nombre: "Pedro Rey Criptopepe1",
      rol: "Referente cripto en Bolivia",
      descripcion: "CriptoEducador desde 2017, docente en el diplomado de criptoeconomia Universidad de Cuyo, fundador de ethereum Bolivia y ex OKX y Binance.",
      redes: "50 K Tik Tok y 5 K Instagram con videos de millones de vistas.",
      foto: "./leads/pedro.jpg",
      iconos: ["bx bxl-tiktok", "bx bxl-instagram"]
    },
    {
      nombre: "Alison Berbetty",
      rol: "Referente cripto en Bolivia", 
      descripcion: "Abogada e Ingeniera en Sistemas, referente cripto en Bolivia, fundadora de Mujeres TICS y varias comunidades tecnológicas.",
      redes: "Core Team de ethereum Bolivia y organizadora de eventos masivos de FINTECH, hackathon y tecnología.",
      foto: "./leads/alison.jpg",
      iconos: ["bx bx-female", "bx bx-code-alt"]
    }
  ]
};

// SVG de elementos blockchain decorativos
const BlockchainDecorations = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Nodos de blockchain */}
    <svg className="absolute top-10 left-10 w-8 h-8 text-[#1753e2]/10" viewBox="0 0 24 24">
      <circle cx="4" cy="12" r="2" fill="currentColor"/>
      <circle cx="12" cy="12" r="2" fill="currentColor"/>
      <circle cx="20" cy="12" r="2" fill="currentColor"/>
      <line x1="6" y1="12" x2="10" y2="12" stroke="currentColor" strokeWidth="1"/>
      <line x1="14" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1"/>
    </svg>
    
    {/* Hexágono blockchain */}
    <svg className="absolute top-20 right-20 w-10 h-10 text-[#6769ac]/10" viewBox="0 0 24 24">
      <path fill="currentColor" d="M12,2L2,7L2,17L12,22L22,17L22,7L12,2Z"/>
    </svg>

    {/* Gráfico crypto */}
    <svg className="absolute bottom-20 left-20 w-8 h-8 text-[#444484]/10" viewBox="0 0 24 24">
      <polyline points="3,14 7,10 11,14 15,8 19,12 21,10" fill="none" stroke="currentColor" strokeWidth="2"/>
    </svg>

    {/* Shield security */}
    <svg className="absolute bottom-10 right-10 w-8 h-8 text-[#150d77]/10" viewBox="0 0 24 24">
      <path fill="currentColor" d="M12,1L3,5V11C3,16.55 6.84,21.74 12,23C17.16,21.74 21,16.55 21,11V5L12,1Z"/>
    </svg>
  </div>
);

const OrganizersSection = () => {
  return (
    <section id="organizadores" className="relative bg-gradient-to-br from-[#0f0f23] to-[#1a1a3d] text-white py-12 px-4 sm:px-6 overflow-hidden">
      <BlockchainDecorations />
      
      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Título Principal */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
            <span className="text-[#1753e2] text-sm font-semibold uppercase">TEAM LÍDER</span>
            <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
          </div>
          
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            {organizadores.titulo}
          </h2>
          
          <div className="flex justify-center items-center gap-3">
            <div className="w-8 h-0.5 bg-gradient-to-r from-transparent to-[#1753e2] rounded-full"></div>
            <div className="w-2 h-2 border border-[#6769ac] rounded-full animate-pulse"></div>
            <div className="w-8 h-0.5 bg-gradient-to-l from-transparent to-[#1753e2] rounded-full"></div>
          </div>
        </div>

        {/* Grid de Organizadores */}
        <div className="space-y-8">
          {organizadores.organizadores.map((organizador, index) => (
            <div key={index} className="group">
              <div className="flex flex-col lg:flex-row items-center gap-6">
                
                {/* Foto del Organizador */}
                <div className="flex-shrink-0 relative">
                  <div className="relative w-32 h-32 sm:w-40 sm:h-40">
                    {/* Marco hexagonal */}
                    <svg className="absolute inset-0 w-full h-full text-[#1753e2] transform group-hover:scale-105 transition-transform duration-300" viewBox="0 0 100 100">
                      <defs>
                        <linearGradient id={`hexGradient${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#1753e2" />
                          <stop offset="100%" stopColor="#6769ac" />
                        </linearGradient>
                      </defs>
                      <path 
                        d="M50 5L85 25L85 75L50 95L15 75L15 25Z" 
                        fill={`url(#hexGradient${index})`}
                        fillOpacity="0.1"
                        stroke={`url(#hexGradient${index})`}
                        strokeWidth="2"
                      />
                    </svg>
                    
                    {/* Contenedor de foto circular */}
                    <div className="absolute inset-3 rounded-full overflow-hidden border border-white/20 group-hover:border-[#f3f3f3] transition-all duration-300">
                      <div className="w-full h-full bg-gradient-to-br from-[#ffffff] to-[#ffffff] flex items-center justify-center">
                        <img src={organizador.foto} alt={organizador.nombre} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Información del Organizador */}
                <div className="flex-1 text-center lg:text-left">
                  {/* Nombre y Rol */}
                  <div className="mb-4">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {organizador.nombre}
                    </h3>
                    <div className="inline-flex items-center gap-1 px-3 py-1 bg-[#1753e2]/20 rounded-full border border-[#1753e2]/30">
                      <div className="w-1 h-1 bg-[#1753e2] rounded-full animate-pulse"></div>
                      <p className="text-[#1753e2] font-semibold text-sm">
                        {organizador.rol}
                      </p>
                    </div>
                  </div>

                  {/* Descripción */}
                  <p className="text-[#CCCCFF] text-sm leading-relaxed mb-4">
                    {organizador.descripcion}
                  </p>

                  {/* Redes Sociales */}
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10 group-hover:border-[#1753e2]/40 transition-all duration-300">
                    <div className="flex items-center justify-center lg:justify-start gap-3">
                      <div className="flex items-center gap-1">
                        {organizador.iconos.map((icono, i) => (
                          <i key={i} className={`${icono} text-base text-[#6769ac]`}></i>
                        ))}
                      </div>
                      <p className="text-[#CCCCFF] text-xs font-medium">
                        {organizador.redes}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Separador entre organizadores */}
              {index < organizadores.organizadores.length - 1 && (
                <div className="mt-8 flex justify-center">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-0.5 bg-gradient-to-r from-transparent to-[#1753e2] rounded-full"></div>
                    <div className="w-1 h-1 border border-[#6769ac] rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 border border-[#1753e2] rounded-full animate-pulse"></div>
                    <div className="w-1 h-1 border border-[#6769ac] rounded-full animate-pulse"></div>
                    <div className="w-6 h-0.5 bg-gradient-to-l from-transparent to-[#1753e2] rounded-full"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OrganizersSection;