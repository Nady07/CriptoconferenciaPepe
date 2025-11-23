import { SponsorsData, Sponsor } from "../types/sponsorsData";
import sponsorsData from "../data/sponsorsData.json";

const SponsorsSection = () => {
  const { sponsors } = sponsorsData as SponsorsData;

  // Contar sponsors por categoría para lógica responsive
  const hasMainSponsors = sponsors.main.length > 0;
  const hasGoldSponsors = sponsors.gold.length > 0;
  const hasSilverSponsors = sponsors.silver.length > 0;

  // Componente para Main Sponsor
  const MainSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => {
    const badgeStyle: React.CSSProperties = {
      background: "linear-gradient(90deg,#FFD54A,#FFB300)",
      boxShadow: "0 6px 18px rgba(255,197,0,0.18), 0 0 28px rgba(255,197,0,0.10)",
    };

    return (
      <div className="group relative p-4 transition-all duration-500 hover:scale-105 hover:rotate-1">
        {/* Badge con mejor posicionamiento para móvil */}
        <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-20">
          <span 
            style={badgeStyle} 
            className="inline-block text-white text-xs font-bold px-3 py-1.5 rounded-full whitespace-nowrap"
          >
            {sponsor.badge}
          </span>
        </div>

        {/* Card container con mejor responsive */}
        <div className="flex items-center justify-center">
          <div
            className="relative overflow-hidden bg-gradient-to-br from-yellow-500/10 to-yellow-600/5 backdrop-blur-sm"
            style={{
              border: '1px solid #FFD54A',
              padding: '12px',
              borderRadius: '16px',
              boxShadow: '0 8px 32px rgba(255,213,74,0.25), 0 0 24px rgba(255,197,0,0.15), 0 0 48px rgba(255,197,0,0.08)'
            }}
          >
            {/* Efecto de brillo al hover */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/10 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            
            <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 lg:w-72 lg:h-72 flex items-center justify-center p-2 relative z-10">
              <img
                src={sponsor.logo}
                alt={sponsor.name || 'Sponsor'}
                className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
                style={{ filter: 'contrast(1.2) saturate(1.06) brightness(1.02)' }}
              />
            </div>
          </div>
        </div>
      </div>
    );
  };

  // Componente para Gold Sponsor
  const GoldSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => (
    <div className="group relative p-3 transition-all duration-500 hover:scale-105">
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-20">
        <span 
          style={{ 
            background: 'rgba(255, 213, 74, 0.15)', 
            border: '1px solid #FFD54A', 
            color: '#FFD54A', 
            backdropFilter: 'blur(10px)',
            boxShadow: '0 4px 20px rgba(255,213,74,0.15)',
            borderRadius: '9999px'
          }} 
          className="inline-block text-xs font-bold px-3 py-1.5"
        >
          {sponsor.badge}
        </span>
      </div>

      <div
        className="relative overflow-hidden bg-gradient-to-br from-yellow-500/5 to-yellow-600/5 backdrop-blur-sm"
        style={{
          border: '1px solid #FFD54A',
          padding: '10px',
          borderRadius: '14px',
          boxShadow: '0 6px 24px rgba(255,213,74,0.2), 0 0 16px rgba(255,197,0,0.15)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        
        <div className="w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 flex items-center justify-center p-2 relative z-10">
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
            style={{ filter: 'contrast(1.18) saturate(1.06) brightness(1.03)' }}
          />
        </div>
      </div>
    </div>
  );

  // Componente para Silver Sponsors
  const SilverSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => (
    <div className="group relative p-2 transition-all duration-500 hover:scale-105">
      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-20">
        <span 
          style={{ 
            background: 'linear-gradient(90deg,#9ca3b3,#6b7280)', 
            boxShadow: '0 4px 16px rgba(0,0,0,0.3)',
            backdropFilter: 'blur(10px)'
          }} 
          className="inline-block text-white text-xs font-bold px-2.5 py-1 rounded-full"
        >
          {sponsor.badge}
        </span>
      </div>

      <div
        className="relative overflow-hidden bg-gradient-to-br from-gray-500/5 to-gray-600/5 backdrop-blur-sm"
        style={{
          border: '1px solid #FFD54A',
          padding: '8px',
          borderRadius: '12px',
          boxShadow: '0 4px 20px rgba(255,213,74,0.12), 0 0 12px rgba(255,197,0,0.1)'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-400/5 to-transparent transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
        
        <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 lg:w-40 lg:h-40 flex items-center justify-center p-1 relative z-10">
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110"
            style={{ filter: 'contrast(1.12) saturate(1.03)' }}
          />
        </div>
      </div>
    </div>
  );

  // Si no hay sponsors
  if (!hasMainSponsors && !hasGoldSponsors && !hasSilverSponsors) {
    return (
      <section className="w-full bg-gradient-to-br from-[#222244] via-[#1a1a33] to-[#111122] py-16 px-4 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
            Nuestros Sponsors
          </h2>
          
          <p className="text-[#6769ac] mb-8 text-lg">Próximamente anunciaremos nuestros sponsors</p>
          <button className="bg-gradient-to-r from-[#1753e2] to-[#1348c7] hover:from-[#1348c7] hover:to-[#0f3cb0] text-white font-semibold py-3 px-8 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg">
            Ser Sponsor
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full bg-gradient-to-br from-[#222244] via-[#1a1a33] to-[#111122] pt-12 lg:pt-16 pb-8 lg:pb-12 px-4 lg:px-8 text-white relative overflow-hidden">
      {/* Efectos de fondo elegantes */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-blue-900/10" />
      <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-400/3 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-blue-400/3 rounded-full blur-3xl" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Título mejorado */}
        <div className="text-center mb-14 lg:mb-20">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
            Nuestros Sponsors
          </h2>      
        </div>

        {/* Main Sponsors - Layout mejorado para móvil */}
        {hasMainSponsors && (
          <div className="mb-16 lg:mb-20">
            <div className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-12">
              {sponsors.main.map((sponsor, index) => (
                <MainSponsorCard key={index} sponsor={sponsor} />
              ))}
            </div>
          </div>
        )}

        {/* Gold Sponsors */}
        {hasGoldSponsors && (
          <div className="mb-16 lg:mb-20">
            <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-center mb-10">
              <span className="bg-gradient-to-r from-yellow-400 to-yellow-200 bg-clip-text text-transparent">
                Gold Sponsors
              </span>
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-6 sm:gap-8 lg:gap-10">
              {sponsors.gold.map((sponsor, index) => (
                <GoldSponsorCard key={index} sponsor={sponsor} />
              ))}
            </div>
          </div>
        )}

        {/* Silver Sponsors */}
        {hasSilverSponsors && (
          <div className="mb-12 lg:mb-16">
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold text-center mb-8">
              <span className="bg-gradient-to-r from-gray-300 to-gray-400 bg-clip-text text-transparent">
                Silver Sponsors
              </span>
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 lg:gap-8">
              {sponsors.silver.map((sponsor, index) => (
                <SilverSponsorCard key={index} sponsor={sponsor} />
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};

export default SponsorsSection;