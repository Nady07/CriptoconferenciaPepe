import { useState, useRef } from "react";
import { Speaker } from "../types/speakersData";
import speakersData from "../data/speakersData.json";

// Función para validar y convertir los datos del JSON
const validateSpeaker = (data: any): Speaker => {
  return {
    ...data,
    tipoEvento: data.tipoEvento as "Conferencia" | "Panel" | "Inauguración" | "Networking" | "Clausura"
  };
};

const SpeakersPage = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>("Todos");
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  const filters = ["Todos", "Conferencia", "Panel", "Inauguración", "Networking", "Clausura"];
  
  // Validar y convertir los speakers
  const validatedSpeakers: Speaker[] = speakersData.speakers.map(validateSpeaker);
  
  const filteredSpeakers = activeFilter === "Todos" 
    ? validatedSpeakers 
    : validatedSpeakers.filter(s => s.tipoEvento === activeFilter);

  // Navegación del carrusel
  const nextSlide = () => {
    setCurrentSlide((prev) => 
      prev === filteredSpeakers.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => 
      prev === 0 ? filteredSpeakers.length - 1 : prev - 1
    );
  };

  // SVG de fondo cripto
  const CryptoSVG = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg className="absolute top-10 left-10 w-8 h-8 text-[#1753e2]/10" viewBox="0 0 24 24">
        <path fill="currentColor" d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"/>
        <path fill="currentColor" d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7z"/>
      </svg>
      
      <svg className="absolute top-20 right-20 w-6 h-6 text-[#6769ac]/10" viewBox="0 0 24 24">
        <circle cx="4" cy="12" r="2" fill="currentColor"/>
        <circle cx="12" cy="12" r="2" fill="currentColor"/>
        <circle cx="20" cy="12" r="2" fill="currentColor"/>
        <line x1="6" y1="12" x2="10" y2="12" stroke="currentColor" strokeWidth="1"/>
        <line x1="14" y1="12" x2="18" y2="12" stroke="currentColor" strokeWidth="1"/>
      </svg>

      <svg className="absolute bottom-20 left-20 w-8 h-8 text-[#444484]/10" viewBox="0 0 24 24">
        <polyline points="3,14 7,10 11,14 15,8 19,12 21,10" fill="none" stroke="currentColor" strokeWidth="2"/>
      </svg>
    </div>
  );

  // Componente de Card de Speaker
  const SpeakerCard = ({ speaker, onClick }: { speaker: Speaker; onClick: () => void }) => (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      }}
      className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-[#1753e2]/40 hover:bg-white/10 transition-all duration-300 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
    >
      {/* Imagen del Speaker */}
      <div className="relative mb-4">
        <div className="w-full h-40 rounded-lg overflow-hidden bg-gradient-to-br from-[#1753e2] to-[#6769ac]">
          <img
            src={speaker.imagen}
            alt={speaker.nombre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        
        {/* Badges */}
        <div className="absolute top-2 left-2 bg-[#1753e2] text-white px-2 py-1 rounded-full text-xs font-semibold">
          {speaker.horario}
        </div>
        <div className="absolute top-2 right-2 bg-[#141427] text-[#CCCCFF] px-2 py-1 rounded-full text-xs border border-[#373C84]">
          {speaker.tipoEvento}
        </div>
      </div>

      {/* Información */}
      <div className="space-y-2">
        <h3 className="text-white font-semibold text-sm leading-tight group-hover:text-[#1753e2] transition-colors duration-300">
          {speaker.nombre}
        </h3>
        
        <div className="space-y-1">
          <p className="text-[#CCCCFF] text-xs">{speaker.rol}</p>
          {speaker.empresa && (
            <p className="text-[#6769ac] text-xs">{speaker.empresa}</p>
          )}
        </div>

        <p className="text-[#CCCCFF] text-xs leading-relaxed line-clamp-2">
          {speaker.descripcion}
        </p>

        {/* Redes Sociales */}
        {speaker.redes && (
          <div className="flex gap-2 pt-2">
            {speaker.redes.twitter && (
              <a 
                href={speaker.redes.twitter}
                onClick={e => e.stopPropagation()}
                className="text-[#6769ac] hover:text-[#1753e2] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 rounded"
                tabIndex={0}
              >
                <i className="bx bxl-twitter text-sm"></i>
              </a>
            )}
            {speaker.redes.linkedin && (
              <a 
                href={speaker.redes.linkedin}
                onClick={e => e.stopPropagation()}
                className="text-[#6769ac] hover:text-[#1753e2] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 rounded"
                tabIndex={0}
              >
                <i className="bx bxl-linkedin text-sm"></i>
              </a>
            )}
            {speaker.redes.web && (
              <a 
                href={speaker.redes.web}
                onClick={e => e.stopPropagation()}
                className="text-[#6769ac] hover:text-[#1753e2] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 rounded"
                tabIndex={0}
              >
                <i className="bx bx-globe text-sm"></i>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#141427] to-[#191932] text-white py-8 px-4 sm:px-6 relative overflow-hidden">
      <CryptoSVG />
      
      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-8 relative z-10">
        <div className="inline-flex items-center gap-2 mb-3">
          <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
          <span className="text-[#1753e2] text-sm font-semibold">SPEAKERS & AGENDA</span>
          <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
        </div>
        
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          Nuestros Expositores
        </h1>
        
        <div className="w-16 h-0.5 bg-gradient-to-r from-[#1753e2] to-[#6769ac] rounded-full mx-auto mb-4"></div>
        
        <p className="text-[#CCCCFF] max-w-2xl mx-auto leading-relaxed text-sm">
          Conoce a nuestros destacados speakers y la agenda completa del evento. 
          Una jornada llena de conocimiento sobre blockchain, cripto y el futuro financiero.
        </p>
      </div>

      {/* Filtros */}
      <div className="max-w-6xl mx-auto mb-8 relative z-10">
        <div className="flex flex-wrap gap-2 justify-center">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-2 rounded-lg font-medium transition-all duration-300 text-sm flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 ${
                activeFilter === f
                  ? "bg-[#1753e2] text-white shadow-lg"
                  : "bg-[#141427] text-[#CCCCFF] border border-[#373C84] hover:bg-white/5 hover:text-white"
              }`}
            >
              {f === "Conferencia" && <i className="bx bx-microphone text-xs"></i>}
              {f === "Panel" && <i className="bx bx-group text-xs"></i>}
              {f === "Inauguración" && <i className="bx bx-party text-xs"></i>}
              {f === "Networking" && <i className="bx bx-network-chart text-xs"></i>}
              {f === "Clausura" && <i className="bx bx-flag text-xs"></i>}
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid de Speakers - Desktop */}
      <div className="max-w-6xl mx-auto relative z-10 hidden md:block">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSpeakers.map(speaker => (
            <SpeakerCard 
              key={speaker.id} 
              speaker={speaker} 
              onClick={() => setSelectedSpeaker(speaker)} 
            />
          ))}
        </div>
      </div>

      {/* Carrusel de Speakers - Mobile */}
      <div className="max-w-6xl mx-auto relative z-10 md:hidden">
        <div className="relative">
          {/* Contenedor del carrusel */}
          <div 
            ref={carouselRef}
            className="overflow-hidden"
          >
            <div 
              className="flex transition-transform duration-300 ease-in-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {filteredSpeakers.map(speaker => (
                <div key={speaker.id} className="w-full flex-shrink-0 px-2">
                  <SpeakerCard 
                    speaker={speaker} 
                    onClick={() => setSelectedSpeaker(speaker)} 
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Controles del carrusel */}
          {filteredSpeakers.length > 1 && (
            <>
              {/* Botón anterior */}
              <button
                onClick={prevSlide}
                className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-[#141427]/80 hover:bg-[#1753e2] text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
                aria-label="Speaker anterior"
              >
                <i className="bx bx-chevron-left text-xl"></i>
              </button>

              {/* Botón siguiente */}
              <button
                onClick={nextSlide}
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-[#141427]/80 hover:bg-[#1753e2] text-white w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
                aria-label="Siguiente speaker"
              >
                <i className="bx bx-chevron-right text-xl"></i>
              </button>
            </>
          )}

          {/* Indicadores de slide */}
          {filteredSpeakers.length > 1 && (
            <div className="flex justify-center mt-4 space-x-2">
              {filteredSpeakers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 ${
                    index === currentSlide 
                      ? 'bg-[#1753e2] w-4' 
                      : 'bg-[#373C84] hover:bg-[#6769ac]'
                  }`}
                  aria-label={`Ir al slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal de Detalle */}
      {selectedSpeaker && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div 
            className="bg-gradient-to-br from-[#141427] to-[#191932] rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative border border-[#373C84]"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setSelectedSpeaker(null)} 
              className="absolute top-4 right-4 text-[#CCCCFF] hover:text-white bg-white/5 hover:bg-white/10 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
              aria-label="Cerrar modal"
            >
              <i className="bx bx-x text-lg"></i>
            </button>
            
            <div className="flex flex-col md:flex-row gap-6">
              {/* Imagen */}
              <div className="md:w-1/3">
                <div className="relative">
                  <img 
                    src={selectedSpeaker.imagen} 
                    alt={selectedSpeaker.nombre} 
                    className="w-full h-48 md:h-64 object-cover rounded-xl border border-[#373C84]" 
                  />
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between">
                    <span className="bg-[#1753e2] text-white px-2 py-1 rounded-full text-xs font-semibold">
                      {selectedSpeaker.horario}
                    </span>
                    <span className="bg-[#141427] text-[#CCCCFF] px-2 py-1 rounded-full text-xs border border-[#373C84]">
                      {selectedSpeaker.tipoEvento}
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Información */}
              <div className="md:w-2/3">
                <h2 className="text-xl font-bold text-white mb-2">
                  {selectedSpeaker.nombre}
                </h2>
                
                <div className="space-y-2 mb-4">
                  <p className="text-[#1753e2] font-semibold text-sm">
                    {selectedSpeaker.rol}
                  </p>
                  {selectedSpeaker.empresa && (
                    <p className="text-[#6769ac] text-sm">
                      {selectedSpeaker.empresa}
                    </p>
                  )}
                </div>

                <p className="text-[#CCCCFF] text-sm leading-relaxed mb-6">
                  {selectedSpeaker.descripcion}
                </p>
                
                {/* Redes Sociales */}
                {selectedSpeaker.redes && (
                  <div className="flex gap-3 flex-wrap">
                    {selectedSpeaker.redes.twitter && (
                      <a 
                        href={selectedSpeaker.redes.twitter}
                        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg transition-all duration-300 border border-[#373C84] text-sm focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bxl-twitter text-[#1753e2]"></i>
                        <span className="text-[#CCCCFF]">Twitter</span>
                      </a>
                    )}
                    {selectedSpeaker.redes.linkedin && (
                      <a 
                        href={selectedSpeaker.redes.linkedin}
                        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg transition-all duration-300 border border-[#373C84] text-sm focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bxl-linkedin text-[#1753e2]"></i>
                        <span className="text-[#CCCCFF]">LinkedIn</span>
                      </a>
                    )}
                    {selectedSpeaker.redes.web && (
                      <a 
                        href={selectedSpeaker.redes.web}
                        className="flex items-center gap-2 bg-white/5 hover:bg-white/10 px-3 py-2 rounded-lg transition-all duration-300 border border-[#373C84] text-sm focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bx-globe text-[#1753e2]"></i>
                        <span className="text-[#CCCCFF]">Web</span>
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