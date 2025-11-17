
const partners = [
  { name: "hervas", logo: "../sponsors/hervascolor.png" },
  { name: "gdg", logo: "../sponsors/gdg.png" },
  { name: "wtm", logo: "../sponsors/wtm.png" },
  { name: "mujerestics", logo: "../sponsors/mujerestics.png" },
  { name: "Buidlers Bolivia", logo: "../sponsors/Buidlers.png" },
  { name: "Universidad Católica Boliviana", logo: "../sponsors/ucb.png" },
  { name: "Vaquita", logo: "../sponsors/vaquita.png" },
  { name: "Ficct Ladies", logo: "../sponsors/FicctLadies.png" },
  { name: "cursor", logo: "../sponsors/cursor.png" },
];

const PartnersSection = () => {
  return (
    <section className="w-full bg-gradient-to-br from-[#111122] via-[#1a1a33] to-[#222244] py-8 px-1  text-white overflow-hidden">
      {/* Título y descripción */}
      <div className="max-w-6xl mx-auto text-center mb-10">

        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
                    Nuestros Aliados
        </h2>
        <p className="text-[#CCCCFF] text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
          Agradecemos enormemente el apoyo de las organizaciones e instituciones que hacen posible este evento de blockchain y criptomonedas.
        </p>
      </div>

      {/* Carrusel animado */}
      <div className="relative w-full overflow-hidden">
        <div className="flex animate-scroll gap-8 px-4 py-4">
          {[...partners, ...partners].map((partner, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-44 bg-[#1a1a33]/80 border border-[#0769E2]/20 p-6 rounded-2xl hover:bg-[#1a1a33]/60 hover:border-[#0776FE] hover:shadow-[0_0_25px_rgba(7,105,226,0.5)] transition-all duration-500 backdrop-blur-sm shadow-lg"
            >
              <img
                src={partner.logo}
                alt={partner.name}
                className="h-20 mx-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
              />
            </div>
          ))}
        </div>

        {/* Gradientes laterales */}
        <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-[#111122] to-transparent z-10"></div>
        <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-[#111122] to-transparent z-10"></div>
      </div>



      {/* Animación */}
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-scroll {
          animation: scroll 25s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default PartnersSection;
