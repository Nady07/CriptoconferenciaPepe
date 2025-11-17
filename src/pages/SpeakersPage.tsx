import { useState } from "react";

// Interface de cada speaker
export interface Speaker {
  id: number;
  nombre: string;
  rol: string;
  empresa?: string;
  imagen: string;
  horario: string;
  tipoEvento: "Conferencia" | "Panel" | "Inauguración" | "Networking" | "Clausura";
  descripcion?: string;
  redes?: {
    twitter?: string;
    linkedin?: string;
    web?: string;
  };
}

// Lista de speakers con imágenes online (placeholder de ejemplo)
export const speakers: Speaker[] = [
  {
    id: 1,
    nombre: "Alison Berbetty",
    rol: "Presentadora",
    horario: "15:00",
    tipoEvento: "Inauguración",
    descripcion: "Apertura oficial de la cripto conferencia con bienvenida y presentación de la agenda.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
    redes: { twitter: "#", linkedin: "#" }
  },
  {
    id: 2,
    nombre: "Leopoldo Bebchuk",
    rol: "Jefe de Producto",
    empresa: "MicroStrategy",
    horario: "15:15",
    tipoEvento: "Conferencia",
    descripcion: "Estrategias de adopción empresarial de Bitcoin y casos de éxito.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
    redes: { twitter: "#", linkedin: "#" }
  },
  {
    id: 3,
    nombre: "Huascar Miranda",
    rol: "Gerente de Blockchain",
    empresa: "Consultora",
    horario: "15:45",
    tipoEvento: "Conferencia",
    descripcion: "Tokenización de activos reales: oportunidades y desafíos en Latinoamérica.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
    redes: { twitter: "#", linkedin: "#" }
  },
  {
    id: 4,
    nombre: "Panel: Ecosistema Boliviano",
    rol: "Panelistas",
    horario: "16:15",
    tipoEvento: "Panel",
    descripcion: "Análisis del ecosistema blockchain y cripto en Bolivia.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
  },
  // Agregué más speakers para demostrar mejor el diseño
  {
    id: 5,
    nombre: "Carlos Santos",
    rol: "CEO",
    empresa: "CryptoExchange",
    horario: "16:45",
    tipoEvento: "Conferencia",
    descripcion: "El futuro de los exchanges descentralizados y la seguridad en trading.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
    redes: { twitter: "#", linkedin: "#", web: "#" }
  },
  {
    id: 6,
    nombre: "Marta Rodríguez",
    rol: "Especialista en DeFi",
    empresa: "DeFi Labs",
    horario: "17:30",
    tipoEvento: "Conferencia",
    descripcion: "Finanzas descentralizadas: oportunidades de inversión y riesgos.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
    redes: { twitter: "#", linkedin: "#" }
  },
  {
    id: 7,
    nombre: "Redes y Contactos",
    rol: "Networking",
    horario: "18:15",
    tipoEvento: "Networking",
    descripcion: "Sesión de networking para conectar con profesionales del sector.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
  },
  {
    id: 8,
    nombre: "Clausura del Evento",
    rol: "Organizadores",
    horario: "19:00",
    tipoEvento: "Clausura",
    descripcion: "Cierre oficial del evento con resumen de conclusiones y próximos pasos.",
    imagen: "https://media.licdn.com/dms/image/v2/D4D03AQE4rDddb-xcpA/profile-displayphoto-shrink_400_400/profile-displayphoto-shrink_400_400/0/1703227562644?e=2147483647&v=beta&t=wjbcaza2CLWVudob4eeOl_1n_ociNJpbj1uvIkTfI7M",
  },
];

// Componente
const SpeakersPage = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("Todos");

  const filters = ["Todos", "Conferencia", "Panel", "Inauguración", "Networking", "Clausura"];
  const filteredSpeakers = activeFilter === "Todos" ? speakers : speakers.filter(s => s.tipoEvento === activeFilter);

  // SVG de fondo cripto
  const CryptoSVG = () => (
    <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
      <defs>
        <linearGradient id="cryptoGradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
        <pattern id="blockchain" width="10" height="10" patternUnits="userSpaceOnUse">
          <rect width="10" height="10" fill="transparent" />
          <path d="M0,0 L10,10 M10,0 L0,10" stroke="url(#cryptoGradient)" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="100" height="100" fill="url(#blockchain)" />
      
      {/* Elementos decorativos tipo blockchain */}
      <circle cx="20" cy="30" r="2" fill="url(#cryptoGradient)" opacity="0.7" />
      <circle cx="80" cy="20" r="1.5" fill="url(#cryptoGradient)" opacity="0.5" />
      <circle cx="40" cy="70" r="1" fill="url(#cryptoGradient)" opacity="0.3" />
      <circle cx="70" cy="60" r="1.5" fill="url(#cryptoGradient)" opacity="0.6" />
      <circle cx="10" cy="50" r="1" fill="url(#cryptoGradient)" opacity="0.4" />
      <circle cx="90" cy="80" r="2" fill="url(#cryptoGradient)" opacity="0.8" />
    </svg>
  );

  // SVG para el ícono de Bitcoin
  const BitcoinIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2ZM13 17.5V19H11V17.5C8.93 17.18 7.5 15.71 7.5 14C7.5 12.29 8.93 10.82 11 10.5V7H13V10.5C15.07 10.82 16.5 12.29 16.5 14C16.5 15.71 15.07 17.18 13 17.5ZM13.5 14C13.5 13.17 12.83 12.5 12 12.5C11.17 12.5 10.5 13.17 10.5 14C10.5 14.83 11.17 15.5 12 15.5C12.83 15.5 13.5 14.83 13.5 14ZM10.5 10.5C9.4 10.82 8.5 11.71 8.5 12.75C8.5 13.79 9.4 14.68 10.5 15V10.5ZM13.5 15C14.6 14.68 15.5 13.79 15.5 12.75C15.5 11.71 14.6 10.82 13.5 10.5V15Z" fill="currentColor"/>
    </svg>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0f29] via-[#111122] to-[#050824] text-white p-4 sm:p-6 relative overflow-hidden">
      <CryptoSVG />
      
      {/* Banner principal */}
      <div className="text-center mb-10 relative z-10">
        <div className="flex justify-center items-center mb-4">
          <div className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] p-2 rounded-full">
            <BitcoinIcon />
          </div>
        </div>
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white drop-shadow-xl mb-3 tracking-tight">
          <span className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
            CryptoConferencia
          </span>
        </h1>
        <p className="text-white/70 max-w-3xl mx-auto text-sm sm:text-base md:text-lg leading-relaxed">
          Conoce a nuestros destacados speakers y la agenda completa del evento. 
          Una jornada llena de conocimiento sobre blockchain, cripto y el futuro financiero.
        </p>

        {/* Indicadores iniciales */}
        <div className="mt-6 flex flex-wrap gap-2 justify-center">
          <span className="bg-gradient-to-r from-[#2a2f6b] to-[#1a1e49] px-4 py-2 rounded-full text-xs sm:text-sm border border-[#3a3f8a] flex items-center gap-2">
            <i className="bx bx-time text-base"></i> 14:30 - Registro
          </span>
          <span className="bg-gradient-to-r from-[#2a2f6b] to-[#1a1e49] px-4 py-2 rounded-full text-xs sm:text-sm border border-[#3a3f8a] flex items-center gap-2">
            <i className="bx bx-id-card text-base"></i> Acreditación de entradas
          </span>
        </div>
      </div>

      {/* Filtros horizontales */}
      <div className="flex overflow-x-auto pb-4 mb-8 gap-3 justify-start sm:justify-center scrollbar-hide relative z-10">
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`flex-shrink-0 px-5 py-3 rounded-full font-medium transition-all duration-300 flex items-center gap-2 ${
              activeFilter === f
                ? "bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] text-white shadow-lg shadow-purple-500/30"
                : "bg-[#1a1e49] text-white/80 border border-[#2a2f6b] hover:bg-[#2a2f6b] hover:text-white hover:border-[#3a3f8a]"
            }`}
          >
            {f === "Conferencia" && <i className="bx bx-microphone text-sm"></i>}
            {f === "Panel" && <i className="bx bx-group text-sm"></i>}
            {f === "Inauguración" && <i className="bx bx-party text-sm"></i>}
            {f === "Networking" && <i className="bx bx-network-chart text-sm"></i>}
            {f === "Clausura" && <i className="bx bx-flag text-sm"></i>}
            {f}
          </button>
        ))}
      </div>

      {/* Grid de speakers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
        {filteredSpeakers.map(speaker => (
          <div
            key={speaker.id}
            onClick={() => setSelectedSpeaker(speaker)}
            className="cursor-pointer relative bg-gradient-to-br from-[#1A1E49] to-[#0f1338] border border-[#2a2f6b] rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition-all duration-300 group backdrop-blur-sm"
          >
            <div className="h-48 overflow-hidden relative">
              <img
                src={speaker.imagen}
                alt={speaker.nombre}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0f29] to-transparent opacity-80"></div>
              
              {/* Efecto de brillo al hacer hover */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -skew-x-12 transform translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
            </div>

            <div className="p-5 flex flex-col gap-3">
              <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-[#8b5cf6] group-hover:to-[#06b6d4] group-hover:bg-clip-text transition-all duration-300">
                {speaker.nombre}
              </h3>
              <p className="text-white/80 text-sm">{speaker.rol}</p>
              {speaker.empresa && <p className="text-white/60 text-xs">{speaker.empresa}</p>}
              <p className="text-white/60 text-xs line-clamp-2">{speaker.descripcion}</p>

              {/* Redes */}
              {speaker.redes && (speaker.redes.twitter || speaker.redes.linkedin) && (
                <div className="flex gap-3 mt-2">
                  {speaker.redes.twitter && (
                    <a 
                      href={speaker.redes.twitter} 
                      onClick={e => e.stopPropagation()} 
                      className="hover:text-[#1da1f2] transition-colors bg-[#1a1e49] p-2 rounded-full hover:bg-[#2a2f6b]"
                    >
                      <i className="bx bxl-twitter text-lg"></i>
                    </a>
                  )}
                  {speaker.redes.linkedin && (
                    <a 
                      href={speaker.redes.linkedin} 
                      onClick={e => e.stopPropagation()} 
                      className="hover:text-[#0A66C2] transition-colors bg-[#1a1e49] p-2 rounded-full hover:bg-[#2a2f6b]"
                    >
                      <i className="bx bxl-linkedin text-lg"></i>
                    </a>
                  )}
                  {speaker.redes.web && (
                    <a 
                      href={speaker.redes.web} 
                      onClick={e => e.stopPropagation()} 
                      className="hover:text-white transition-colors bg-[#1a1e49] p-2 rounded-full hover:bg-[#2a2f6b]"
                    >
                      <i className="bx bx-globe text-lg"></i>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Etiquetas */}
            <div className="absolute top-3 left-3 bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] px-3 py-1.5 rounded-full text-xs font-semibold shadow-md">
              {speaker.horario}
            </div>
            <div className="absolute top-3 right-3 bg-[#111122]/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs border border-[#2a2f6b]">
              {speaker.tipoEvento}
            </div>
          </div>
        ))}
      </div>

      {/* Modal de detalle */}
      {selectedSpeaker && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div 
            className="bg-gradient-to-br from-[#111122] to-[#0a0f29] rounded-2xl p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl border border-[#2a2f6b]"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedSpeaker(null)} 
              className="absolute top-4 right-4 text-white/60 hover:text-white bg-[#1a1e49] hover:bg-[#2a2f6b] w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 z-10"
            >
              <i className="bx bx-x text-xl"></i>
            </button>
            
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/3 relative">
                <img 
                  src={selectedSpeaker.imagen} 
                  alt={selectedSpeaker.nombre} 
                  className="w-full h-64 md:h-full object-cover rounded-xl border border-[#2a2f6b]" 
                />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                  <span className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] px-3 py-1.5 rounded-full text-xs font-semibold">
                    {selectedSpeaker.horario}
                  </span>
                  <span className="bg-[#111122]/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-xs border border-[#2a2f6b]">
                    {selectedSpeaker.tipoEvento}
                  </span>
                </div>
              </div>
              
              <div className="md:w-2/3">
                <h2 className="text-2xl md:text-3xl font-bold mb-2 bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                  {selectedSpeaker.nombre}
                </h2>
                <p className="text-white/80 text-lg mb-3">
                  {selectedSpeaker.rol}{selectedSpeaker.empresa ? ` - ${selectedSpeaker.empresa}` : ""}
                </p>
                <p className="text-white/70 mb-6 leading-relaxed">{selectedSpeaker.descripcion}</p>
                
                {selectedSpeaker.redes && (
                  <div className="flex gap-4 mt-6">
                    {selectedSpeaker.redes.twitter && (
                      <a 
                        href={selectedSpeaker.redes.twitter} 
                        className="flex items-center gap-2 bg-[#1a1e49] hover:bg-[#2a2f6b] px-4 py-2 rounded-full transition-all duration-300 border border-[#2a2f6b]"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bxl-twitter text-[#1da1f2]"></i>
                        <span>Twitter</span>
                      </a>
                    )}
                    {selectedSpeaker.redes.linkedin && (
                      <a 
                        href={selectedSpeaker.redes.linkedin} 
                        className="flex items-center gap-2 bg-[#1a1e49] hover:bg-[#2a2f6b] px-4 py-2 rounded-full transition-all duration-300 border border-[#2a2f6b]"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bxl-linkedin text-[#0A66C2]"></i>
                        <span>LinkedIn</span>
                      </a>
                    )}
                    {selectedSpeaker.redes.web && (
                      <a 
                        href={selectedSpeaker.redes.web} 
                        className="flex items-center gap-2 bg-[#1a1e49] hover:bg-[#2a2f6b] px-4 py-2 rounded-full transition-all duration-300 border border-[#2a2f6b]"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bx-globe text-white"></i>
                        <span>Web</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SpeakersPage;