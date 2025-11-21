const SectionSponsor = () => {
  return (
    <section className="relative bg-gradient-to-br from-[#0f0f23] to-[#1a1a3d] text-white py-8 px-1 sm:px-6 overflow-hidden">
      {/* SVG de elementos blockchain decorativos */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg
          className="absolute top-6 left-6 w-6 h-6 text-[#1753e2]/10"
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
          className="absolute bottom-6 right-6 w-8 h-8 text-[#6769ac]/10"
          viewBox="0 0 24 24"
        >
          <path fill="currentColor" d="M12,2L2,7L2,17L12,22L22,17L22,7L12,2Z" />
        </svg>
      </div>

      <div className="max-w-3xl mx-auto relative z-10">
        {/* Título Principal más compacto */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-1 mb-3">
            <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
            Prepárate para el Evento
          </h2>
        </div>

        {/* Contenido Principal - tarjeta centrada y compacta similar a SponsorsSection */}
        <div className="mx-auto max-w-5xl w-full bg-white/5 rounded-xl py-3 lg:py-4 px-4 lg:px-6 border border-white/10 hover:border-[#1753e2]/40 transition-all duration-300 shadow-md">
          <div className="flex flex-row items-center gap-2 sm:gap-4">
            {/* Imagen (logo) a la izquierda */}
            <div className="flex-shrink-0 self-center">
              <div className="w-16 h-16 sm:w-24 sm:h-24 lg:w-36 lg:h-36 rounded-xl overflow-hidden border-2 border-[#1753e2]/30 bg-gradient-to-br from-[#1753e2]/10 to-[#6769ac]/10">
                <img
                  src="../sponsors/bigget.png"
                  alt="Talleres Prácticos"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                    const fallback = e.currentTarget.parentElement;
                    if (fallback) {
                      fallback.classList.add(
                        "bg-gradient-to-br",
                        "from-[#1753e2]",
                        "to-[#6769ac]",
                      );
                      fallback.innerHTML = `
                        <div class="w-full h-full flex items-center justify-center">
                          <i class="bx bx-wrench text-white text-2xl"></i>
                        </div>
                      `;
                    }
                  }}
                />
              </div>
            </div>

            {/* Contenido de texto y botón a la derecha */}
            <div className="flex-1 min-w-0 text-left pl-2 sm:pl-3 flex flex-col justify-center">
              <div className="mb-2">
                <p className="text-lg font-bold text-white mb-0 leading-tight">
                  <span className="bg-gradient-to-r from-[#1753e2] to-[#6769ac] bg-clip-text text-transparent">
                    Crea tu cuenta y participa en los talleres prácticos
                  </span>
                </p>
              </div>

              <div className="mt-2">
                <a
                  href="https://partner.bitget.com/bg/YJSM2E"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#1a1f37] to-[#2d1f37] hover:from-[#2a2f4d] hover:to-[#3d2f4d] text-white font-semibold py-2 px-4 rounded-lg border border-[#6769ac]/30 hover:border-[#6769ac] transition-all duration-300 shadow-sm hover:shadow-md transform hover:scale-105 text-sm sm:text-base"
                >
                  <div className="w-4 h-4 flex items-center justify-center">
                    <svg
                      viewBox="0 0 24 24"
                      className="w-4 h-4"
                      fill="currentColor"
                    >
                      <path d="M12 2L2 7l10 5 10-5-10-5zm0 2.5L20.5 7 12 11.5 3.5 7 12 4.5z" />
                      <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
                    </svg>
                  </div>
                  <span>Crear cuenta en Bitget</span>
                  <i className="bx bx-arrow-back bx-rotate-180 text-base"></i>
                </a>
              </div>

              <div className="mt-2">
                <p className="text-xs text-[#CCCCFF]/70 mb-0">
                  Regístrate ahora y prepárate para los talleres
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SectionSponsor;
