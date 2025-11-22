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
    if (count === 2) return "grid-cols-2 lg:grid-cols-2 gap-2 max-w-6xl";
    return "grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 max-w-7xl";
  };

  const getGoldSponsorGrid = () => {
    const count = sponsors.gold.length;
    if (count === 1) return "grid-cols-1 max-w-md";
    if (count === 2) return "grid-cols-2 md:grid-cols-2 gap-2 max-w-4xl";
    return "grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-2 max-w-4xl";
  };

  const getSilverSponsorGrid = () => {
    const count = sponsors.silver.length;
    if (count <= 2) return "grid-cols-2 gap-2 max-w-md";
    if (count <= 4) return "grid-cols-2 sm:grid-cols-3 gap-2 max-w-2xl";
    if (count <= 6) return "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 max-w-3xl";
    return "grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-w-5xl";
  };

  // Componente para Main Sponsor
  const MainSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => {
    // Antes detectábamos Meru para render SVG; ahora siempre mostramos la imagen.
    // Mantener la variable comentada por si se reutiliza más adelante.
    // const isMeru = sponsor.logo && sponsor.logo.toLowerCase().includes("meru");

    const badgeStyle: React.CSSProperties = {
      background: "linear-gradient(90deg,#FFD54A,#FFB300)",
      boxShadow: "0 6px 18px rgba(255,197,0,0.18), 0 0 28px rgba(255,197,0,0.10)",
    };

    const cardBase = (
      <div className="inline-block p-0 transition-all duration-300 overflow-visible relative" style={{borderRadius: '12px'}}>
        {/* Badge positioned absolutely so it doesn't affect card height */}
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
          <span style={badgeStyle} className="inline-block text-white text-[10px] sm:text-[11px] font-semibold px-2.5 py-1 rounded-full">
            {sponsor.badge}
          </span>
        </div>

        <div className="flex items-center justify-center">
          {/* Logo area: fixed responsive box so all logos share the same visual size */}
          <div
            className="inline-block overflow-hidden"
            style={{
              border: '1px solid #FFD54A',
              padding: 6,
              borderRadius: 10,
              boxShadow: '0 4px 10px rgba(255,213,74,0.20), 0 0 18px rgba(255,197,0,0.22), 0 0 36px rgba(255,197,0,0.14)'
            }}>
            <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-56 lg:h-56 flex items-center justify-center">
              <img
                src={sponsor.logo}
                alt={sponsor.name || 'Meru'}
                className="w-full h-full object-contain"
                style={{filter: 'contrast(1.2) saturate(1.06) brightness(1.02)'}}
              />
            </div>
          </div>
        </div>
      </div>
    );

    return cardBase;
  };

  // Componente para Gold Sponsor
  const GoldSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => (
    <div className="inline-block p-0 text-center transition-all duration-300 shadow-md overflow-visible relative" style={{borderRadius: '12px'}}>
      {/* Badge absolute */}
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
        <span style={{background: 'transparent', border: '1px solid #FFD54A', color: '#FFD54A', boxShadow: '0 4px 8px rgba(255,213,74,0.06)', borderRadius: '9999px'}} className="inline-block text-[10px] font-bold px-2 py-1">
          {sponsor.badge}
        </span>
      </div>

      <div
        className="inline-block overflow-hidden"
        style={{
          border: '1px solid #FFD54A',
          padding: 6,
          borderRadius: 10,
          boxShadow: '0 4px 10px rgba(255,213,74,0.20), 0 0 18px rgba(255,197,0,0.22), 0 0 36px rgba(255,197,0,0.14)'
        }}>
        <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-56 lg:h-56 flex items-center justify-center">
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="w-full h-full object-contain"
            style={{filter: 'contrast(1.18) saturate(1.06) brightness(1.03)'}}
          />
        </div>
      </div>
    </div>
  );

  // Componente para Silver Sponsors
  const SilverSponsorCard = ({ sponsor }: { sponsor: Sponsor }) => (
    <div className="inline-block p-0 text-center transition-all duration-300 shadow-sm hover:shadow-md overflow-visible relative" style={{borderRadius: '12px'}}>
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-10">
        <span style={{background: 'linear-gradient(90deg,#9ca3b3,#6b7280)', boxShadow: '0 6px 12px rgba(0,0,0,0.2)'}} className="inline-block text-white text-[9px] font-bold px-2 py-1 rounded-full">
          {sponsor.badge}
        </span>
      </div>

      <div
        className="inline-block overflow-hidden"
        style={{
          border: '1px solid #FFD54A',
          padding: 6,
          borderRadius: 8,
          boxShadow: '0 4px 10px rgba(255,213,74,0.16), 0 0 14px rgba(255,197,0,0.18), 0 0 28px rgba(255,197,0,0.12)'
        }}>
        <div className="w-36 h-36 sm:w-40 sm:h-40 lg:w-54 lg:h-54 flex items-center justify-center">
          <img
            src={sponsor.logo}
            alt={sponsor.name}
            className="w-full h-full object-contain"
            style={{filter: 'contrast(1.12) saturate(1.03)'}}
          />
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
        <div className="text-center mb-1 lg:mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] drop-shadow-lg mb-8">
            Nuestros Sponsors
          </h2>
        </div>

        {/* Main Sponsors */}
        {hasMainSponsors && (
          <div className="mb-8">
              <div className="flex flex-wrap mx-auto justify-center items-center" style={{gap: '8px'}}>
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
            <div className="flex flex-wrap mx-auto justify-center items-center" style={{gap: '8px'}}>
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
            <div className="flex flex-wrap mx-auto justify-center items-center" style={{gap: '8px'}}>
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