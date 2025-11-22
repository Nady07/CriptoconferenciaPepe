import { SponsorsData, Sponsor } from "../types/sponsorsData";
import sponsorsData from "../data/sponsorsData.json";

const SponsorsSection = () => {
  const { sponsors } = sponsorsData as SponsorsData;

  // Contar sponsors por categoría para lógica responsive
  const hasMainSponsors = sponsors.main.length > 0;
  const hasGoldSponsors = sponsors.gold.length > 0;
  const hasSilverSponsors = sponsors.silver.length > 0;

  // Determinar grid columns basado en cantidad de sponsors
  const getMainSponsorGrid = () => {
    const count = sponsors.main.length;
    if (count === 1) return "grid-cols-1 max-w-5xl";
    if (count === 2) return "grid-cols-1 lg:grid-cols-2 gap-6 max-w-6xl";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl";
  };

  const getGoldSponsorGrid = () => {
    const count = sponsors.gold.length;
    if (count === 1) return "grid-cols-1 max-w-md";
    if (count === 2) return "grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl";
    return "grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl";
  };

  const getSilverSponsorGrid = () => {
    const count = sponsors.silver.length;
    if (count <= 2) return "grid-cols-2 gap-3 max-w-md";
    if (count <= 4) return "grid-cols-2 sm:grid-cols-3 gap-3 max-w-2xl";
    if (count <= 6) return "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-w-3xl";
    return "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 max-w-5xl";
  };

  // Componente para Main Sponsor
  const MainSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => (
    <div className="w-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border border-yellow-500/30 rounded-xl py-3 lg:py-4 px-4 lg:px-6 hover:border-yellow-400 transition-all duration-300 shadow-md">
      <div className="text-center mb-2">
        <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
          {sponsor.badge}
        </span>
      </div>

      <div className="flex flex-col lg:flex-row items-center gap-4 lg:gap-6">
        {/* Logo */}
        <div className="flex-shrink-0">
          <div className="w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-white/10 rounded-xl p-3 lg:p-4">
            <img
              src={sponsor.logo}
              alt={sponsor.name}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Información */}
        <div className="flex-1 min-w-0 text-center lg:text-left">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
            {sponsor.name}
          </h3>

          {sponsor.slogan && (
            <p className="text-yellow-200 text-sm sm:text-base font-medium mb-3">
              {sponsor.slogan}
            </p>
          )}

          {/* Features */}
          {sponsor.features && sponsor.features.length > 0 && (
            <div className="flex flex-wrap justify-center lg:justify-start gap-2">
              {sponsor.features.map((feature, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-200 text-xs px-2 py-1 rounded-full"
                >
                  <i className="bx bx-check-circle text-xs"></i>
                  {feature}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Componente para Gold Sponsor
  const GoldSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => (
    <div className="bg-gradient-to-br from-yellow-500/15 to-yellow-600/10 border border-yellow-500/25 rounded-xl p-4 lg:p-6 text-center hover:border-yellow-400 transition-all duration-300 shadow-md">
      <div className="text-center mb-3">
        <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
          {sponsor.badge}
        </span>
      </div>
      
      <div className="flex flex-col items-center gap-3">
        {/* Logo para Gold Sponsor */}
        <div className="w-16 h-16 lg:w-20 lg:h-20 bg-white/10 rounded-xl p-3">
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="w-full h-full object-contain"
          />
        </div>
        
        <div>
          <h3 className="text-lg font-bold text-white mb-1">{sponsor.name}</h3>
          
          {sponsor.slogan && (
            <p className="text-yellow-200 text-sm mb-2">
              {sponsor.slogan}
            </p>
          )}

          {/* Features para Gold Sponsor */}
          {sponsor.features && sponsor.features.length > 0 && (
            <div className="flex flex-wrap justify-center gap-1 mb-3">
              {sponsor.features.slice(0, 2).map((feature, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-200 text-xs px-2 py-1 rounded-full"
                >
                  <i className="bx bx-check-circle text-xs"></i>
                  {feature}
                </span>
              ))}
            </div>
          )}

          {sponsor.buttonText && (
            <button className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-2 px-4 rounded-lg transition-colors duration-200 text-sm">
              {sponsor.buttonText}
            </button>
          )}
        </div>
      </div>
    </div>
  );

  // Componente para Silver Sponsors
  const SilverSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => (
    <div className="bg-gradient-to-br from-gray-500/10 to-gray-600/5 border border-gray-500/20 rounded-lg p-3 text-center hover:border-gray-400 transition-all duration-300 shadow-sm hover:shadow-md">
      <div className="text-center mb-2">
        <span className="inline-block bg-gradient-to-r from-gray-400 to-gray-600 text-white text-[9px] font-bold px-2 py-1 rounded-full">
          {sponsor.badge}
        </span>
      </div>
      
      <div className="flex flex-col items-center gap-2">
        {/* Logo para Silver Sponsor */}
        <div className="w-10 h-10 lg:w-12 lg:h-12 bg-white/10 rounded-lg p-2">
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="w-full h-full object-contain"
          />
        </div>
        
        <div>
          <h3 className="text-sm font-semibold text-white mb-1">{sponsor.name}</h3>
          
          {sponsor.slogan && (
            <p className="text-gray-400 text-xs">
              {sponsor.slogan}
            </p>
          )}

          {/* Features para Silver Sponsor */}
          {sponsor.features && sponsor.features.length > 0 && (
            <div className="flex justify-center mt-1">
              {sponsor.features.slice(0, 1).map((feature, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-1 bg-gray-500/20 text-gray-300 text-[10px] px-2 py-0.5 rounded-full"
                >
                  <i className="bx bx-check-circle text-[10px]"></i>
                  {feature}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Si no hay sponsors en absoluto
  if (!hasMainSponsors && !hasGoldSponsors && !hasSilverSponsors) {
    return (
      <section className="w-full bg-gradient-to-br from-[#222244] via-[#1a1a33] to-[#111122] py-12 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Nuestros Sponsors</h2>
          <p className="text-[#6769ac] mb-6">Próximamente anunciaremos nuestros sponsors</p>
          <button className="bg-[#1753e2] hover:bg-[#1348c7] text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200">
            Ser Sponsor
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-gradient-to-br from-[#222244] via-[#1a1a33] to-[#111122] pt-8 lg:pt-12 pb-4 lg:pb-6 px-4 lg:px-8 text-white overflow-visible relative">
      <div className="max-w-7xl mx-auto">
        {/* Título */}
        <div className="text-center mb-2 lg:mb-10">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] drop-shadow-lg mb-2">
            Nuestros Sponsors
          </h2>
          <p className="text-[#6769ac] text-sm max-w-2xl mx-auto">
            Empresas e instituciones que hacen posible este evento
          </p>
        </div>

        {/* Main Sponsors */}
        {hasMainSponsors && (
          <div className="mb-1">
            <div className={`grid ${getMainSponsorGrid()} mx-auto`}>
              {sponsors.main.map((sponsor, index) => (
                <MainSponsorCard key={index} sponsor={sponsor} />
              ))}
            </div>
          </div>
        )}

        {/* Gold Sponsors */}
        {hasGoldSponsors && (
          <div className="mb-10">
            <h3 className="text-xl font-bold text-center text-white mb-6">Gold Sponsors</h3>
            <div className={`grid ${getGoldSponsorGrid()} mx-auto`}>
              {sponsors.gold.map((sponsor, index) => (
                <GoldSponsorCard key={index} sponsor={sponsor} />
              ))}
            </div>
          </div>
        )}

        {/* Silver Sponsors */}
        {hasSilverSponsors && (
          <div className="mb-8">
            <h3 className="text-lg font-bold text-center text-white mb-6">Silver Sponsors</h3>
            <div className={`grid ${getSilverSponsorGrid()} mx-auto`}>
              {sponsors.silver.map((sponsor, index) => (
                <SilverSponsorCard key={index} sponsor={sponsor} />
              ))}
            </div>
          </div>
        )}

        {/* Call to Action para Sponsors */}
        <div className="text-center mt-12 pt-8 border-t border-white/10">
          <p className="text-[#6769ac] text-sm mb-4">
            ¿Te interesa ser sponsor?
          </p>
          <button className="bg-[#1753e2] hover:bg-[#1348c7] text-white font-semibold py-2 px-6 rounded-lg transition-colors duration-200">
            Contáctanos
          </button>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;