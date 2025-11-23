import { useState, useRef } from "react";
import { Speaker } from "../types/speakersData";
import speakersData from "../data/speakersData.json";

// Función para validar y convertir los datos del JSON
const validateSpeaker = (data: Partial<Speaker>): Speaker => {
  const safe = data as Speaker;
  return {
    ...safe,
    tipoEvento: safe.tipoEvento as
      | "Conferencia"
      | "Panel"
      | "Inauguración"
      | "Networking"
      | "Clausura",
  };
};

const SpeakersPage = () => {
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);

  // Validar y convertir los speakers
  const validatedSpeakers: Speaker[] =
    speakersData.speakers.map((s) => validateSpeaker(s as Partial<Speaker>));

  // Mostrar todos los speakers (filtro removido)
  const filteredSpeakers = validatedSpeakers;

  // Navegación del carrusel
  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === filteredSpeakers.length - 1 ? 0 : prev + 1,
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? filteredSpeakers.length - 1 : prev - 1,
    );
  };

  // SVG de fondo cripto
  const CryptoSVG = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <svg
        className="absolute top-10 left-10 w-8 h-8 text-[#1753e2]/10"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"
        />
        <path fill="currentColor" d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7z" />
      </svg>

      <svg
        className="absolute top-20 right-20 w-6 h-6 text-[#6769ac]/10"
        viewBox="0 0 24 24"
      >
        <circle cx="4" cy="12" r="2" fill="currentColor" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <circle cx="20" cy="12" r="2" fill="currentColor" />
        <line
          x1="6"
          y1="12"
          x2="10"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="12"
          x2="18"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      <svg
        className="absolute bottom-20 left-20 w-8 h-8 text-[#444484]/10"
        viewBox="0 0 24 24"
      >
        <polyline
          points="3,14 7,10 11,14 15,8 19,12 21,10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>
    </div>
  );

  // Componente de Card de Speaker
  const SpeakerCard = ({
    speaker,
    onClick,
  }: {
    speaker: Speaker;
    onClick: () => void;
  }) => (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-[#1753e2]/40 hover:bg-white/10 transition-all duration-300 cursor-pointer group focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 h-full flex flex-col"
    >
      {/* Imagen del Speaker */}
      <div className="relative mb-4 flex-shrink-0">
        <div className="w-full aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-[#0a0a1a] to-[#1a1a3a] relative border border-[#373C84]">
          <img
            src={speaker.imagen}
            alt={speaker.nombre}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 filter brightness-100 contrast-105"
            loading="lazy"
            onError={(e) => {
              // Fallback si la imagen no carga
              const target = e.target as HTMLImageElement;
              target.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200' viewBox='0 0 200 200'%3E%3Crect width='200' height='200' fill='%230a0a1a'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Arial' font-size='16' fill='%236769ac'%3E" +
                speaker.nombre.split(" ")[0] +
                "%3C/text%3E%3C/svg%3E";
            }}
          />
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 bg-[#1753e2] text-white px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg">
          {speaker.horario}
        </div>
        <div className="absolute top-3 right-3 bg-[#141427]/90 backdrop-blur-sm text-[#CCCCFF] px-3 py-1.5 rounded-full text-xs border border-[#373C84] shadow-lg">
          {speaker.tipoEvento}
        </div>
      </div>

      {/* Información */}
      <div className="space-y-3 flex-1 flex flex-col">
        <h3 className="text-white font-bold text-lg leading-tight group-hover:text-[#1753e2] transition-colors duration-300">
          {speaker.nombre}
        </h3>

        <div className="space-y-2">
          <p className="text-[#CCCCFF] text-sm font-medium">{speaker.rol}</p>
          {speaker.empresa && (
            <p className="text-[#6769ac] text-sm">{speaker.empresa}</p>
          )}
        </div>

        <p className="text-[#CCCCFF] text-sm leading-relaxed line-clamp-3 flex-1">
          {speaker.descripcion}
        </p>

        {/* Redes Sociales */}
        {speaker.redes && (
          <div className="flex gap-3 pt-3 border-t border-white/10">
            {speaker.redes.twitter && (
              <a
                href={speaker.redes.twitter}
                onClick={(e) => e.stopPropagation()}
                className="text-[#6769ac] hover:text-[#1DA1F2] transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#1DA1F2] focus:ring-opacity-50 rounded-full p-2 bg-white/5 hover:bg-[#1DA1F2]/10"
                tabIndex={0}
                aria-label={`Twitter de ${speaker.nombre}`}
              >
                <i className="bx bxl-twitter text-base"></i>
              </a>
            )}
            {speaker.redes.linkedin && (
              <a
                href={speaker.redes.linkedin}
                onClick={(e) => e.stopPropagation()}
                className="text-[#6769ac] hover:text-[#0077B5] transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#0077B5] focus:ring-opacity-50 rounded-full p-2 bg-white/5 hover:bg-[#0077B5]/10"
                tabIndex={0}
                aria-label={`LinkedIn de ${speaker.nombre}`}
              >
                <i className="bx bxl-linkedin text-base"></i>
              </a>
            )}
            {speaker.redes.web && (
              <a
                href={speaker.redes.web}
                onClick={(e) => e.stopPropagation()}
                className="text-[#6769ac] hover:text-[#1753e2] transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 rounded-full p-2 bg-white/5 hover:bg-[#1753e2]/10"
                tabIndex={0}
                aria-label={`Sitio web de ${speaker.nombre}`}
              >
                <i className="bx bx-globe text-base"></i>
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0a1a] to-[#11112b] text-white py-8 px-4 sm:px-6 relative overflow-hidden">
      <CryptoSVG />

      {/* Header */}
      <div className="max-w-6xl mx-auto text-center mb-8 relative z-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">
          tiktokers
        </h1>

        <div className="w-16 h-0.5 bg-gradient-to-r from-[#1753e2] to-[#6769ac] rounded-full mx-auto mb-4"></div>
      </div>

      {/* Grid de Speakers - Desktop */}
      <div className="max-w-6xl mx-auto relative z-10 hidden md:block">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredSpeakers.map((speaker) => (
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
          <div ref={carouselRef} className="overflow-hidden rounded-2xl">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {filteredSpeakers.map((speaker) => (
                <div key={speaker.id} className="w-full flex-shrink-0 px-3">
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
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#141427]/90 backdrop-blur-sm hover:bg-[#1753e2] text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
                aria-label="Speaker anterior"
              >
                <i className="bx bx-chevron-left text-2xl"></i>
              </button>

              {/* Botón siguiente */}
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#141427]/90 backdrop-blur-sm hover:bg-[#1753e2] text-white w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shadow-lg focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50"
                aria-label="Siguiente speaker"
              >
                <i className="bx bx-chevron-right text-2xl"></i>
              </button>
            </>
          )}

          {/* Indicadores de slide */}
          {filteredSpeakers.length > 1 && (
            <div className="flex justify-center mt-6 space-x-3">
              {filteredSpeakers.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 ${
                    index === currentSlide
                      ? "bg-[#1753e2] w-8 shadow-lg shadow-[#1753e2]/50"
                      : "bg-[#373C84] hover:bg-[#6769ac]"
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
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
          <div
            className="bg-gradient-to-br from-[#0a0a1a] to-[#11112b] rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative border border-[#373C84] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedSpeaker(null)}
              className="absolute top-4 right-4 text-[#CCCCFF] hover:text-white bg-white/10 hover:bg-[#1753e2] w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 z-10"
              aria-label="Cerrar modal"
            >
              <i className="bx bx-x text-xl"></i>
            </button>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Imagen */}
              <div className="md:w-2/5">
                <div className="relative">
                  <div className="w-full h-64 md:h-80 rounded-xl overflow-hidden bg-gradient-to-br from-[#0a0a1a] to-[#1a1a3a] border-2 border-[#373C84] shadow-lg">
                    <img
                      src={selectedSpeaker.imagen}
                      alt={selectedSpeaker.nombre}
                      className="w-full h-full object-cover filter brightness-100 contrast-105"
                    />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 flex justify-between">
                    <span className="bg-[#1753e2] text-white px-3 py-2 rounded-full text-sm font-semibold shadow-lg">
                      {selectedSpeaker.horario}
                    </span>
                    <span className="bg-[#141427]/90 backdrop-blur-sm text-[#CCCCFF] px-3 py-2 rounded-full text-sm border border-[#373C84] shadow-lg">
                      {selectedSpeaker.tipoEvento}
                    </span>
                  </div>
                </div>
              </div>

              {/* Información */}
              <div className="md:w-3/5">
                <h2 className="text-2xl font-bold text-white mb-4">
                  {selectedSpeaker.nombre}
                </h2>

                <div className="space-y-3 mb-6">
                  <p className="text-[#1753e2] font-bold text-lg">
                    {selectedSpeaker.rol}
                  </p>
                  {selectedSpeaker.empresa && (
                    <p className="text-[#6769ac] text-base font-medium">
                      {selectedSpeaker.empresa}
                    </p>
                  )}
                </div>

                <p className="text-[#CCCCFF] text-base leading-relaxed mb-8">
                  {selectedSpeaker.descripcion}
                </p>

                {/* Redes Sociales */}
                {selectedSpeaker.redes && (
                  <div className="flex gap-4 flex-wrap">
                    {selectedSpeaker.redes.twitter && (
                      <a
                        href={selectedSpeaker.redes.twitter}
                        className="flex items-center gap-3 bg-white/5 hover:bg-[#1DA1F2]/20 px-4 py-3 rounded-xl transition-all duration-300 border border-[#373C84] hover:border-[#1DA1F2] text-base focus:outline-none focus:ring-2 focus:ring-[#1DA1F2] focus:ring-opacity-50 group"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bxl-twitter text-[#1DA1F2] text-xl group-hover:scale-110 transition-transform duration-300"></i>
                        <span className="text-[#CCCCFF] group-hover:text-white">
                          Twitter
                        </span>
                      </a>
                    )}
                    {selectedSpeaker.redes.linkedin && (
                      <a
                        href={selectedSpeaker.redes.linkedin}
                        className="flex items-center gap-3 bg-white/5 hover:bg-[#0077B5]/20 px-4 py-3 rounded-xl transition-all duration-300 border border-[#373C84] hover:border-[#0077B5] text-base focus:outline-none focus:ring-2 focus:ring-[#0077B5] focus:ring-opacity-50 group"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bxl-linkedin text-[#0077B5] text-xl group-hover:scale-110 transition-transform duration-300"></i>
                        <span className="text-[#CCCCFF] group-hover:text-white">
                          LinkedIn
                        </span>
                      </a>
                    )}
                    {selectedSpeaker.redes.web && (
                      <a
                        href={selectedSpeaker.redes.web}
                        className="flex items-center gap-3 bg-white/5 hover:bg-[#1753e2]/20 px-4 py-3 rounded-xl transition-all duration-300 border border-[#373C84] hover:border-[#1753e2] text-base focus:outline-none focus:ring-2 focus:ring-[#1753e2] focus:ring-opacity-50 group"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bx bx-globe text-[#1753e2] text-xl group-hover:scale-110 transition-transform duration-300"></i>
                        <span className="text-[#CCCCFF] group-hover:text-white">
                          Web
                        </span>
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
