const SponsorsSection = () => {
  const sponsors = {
    main: [
      {
        name: "Meru",
        logo: "../sponsors/meru.png",
        slogan: "Tu billetera digital en Bolivia",
        description:
          "La app más confiable para gestionar tus criptoactivos y realizar transacciones seguras",
        features: [],
        badge: "Main Sponsor",
      },
    ],
    gold: [
      {
        name: "App Store",
        icon: "bxl-apple",
        description: "Próximamente en",
        platform: "iOS",
        url: "#",
        badge: "Gold Sponsor",
        buttonText: "Notificarme",
      },
    ],
    silver: [
      {
        name: "Sitio Web",
        icon: "bxs-globe",
        description: "Visita nuestro",
        url: "https://meru.finance",
        badge: "Silver Sponsor",
      },
      {
        name: "GitHub",
        icon: "bxl-github",
        description: "Código abierto en",
        url: "https://github.com/meru-app",
        badge: "Silver Sponsor",
      },
      {
        name: "Discord",
        icon: "bxl-discord-alt",
        description: "Comunidad en",
        url: "https://discord.gg/meru",
        badge: "Silver Sponsor",
      },
      {
        name: "Twitter",
        icon: "bxl-twitter",
        description: "Síguenos en",
        url: "https://twitter.com/getmeru",
        badge: "Silver Sponsor",
      },
      {
        name: "Telegram",
        icon: "bxl-telegram",
        description: "Únete a",
        url: "https://t.me/meruapp",
        badge: "Silver Sponsor",
      },
      {
        name: "YouTube",
        icon: "bxl-youtube",
        description: "Tutoriales en",
        url: "https://youtube.com/meru",
        badge: "Silver Sponsor",
      },
    ],
  };

  return (
    <section className="w-full bg-gradient-to-br from-[#222244] via-[#1a1a33] to-[#111122] pt-8 lg:pt-12 pb-4 lg:pb-6 px-4 lg:px-8 text-white overflow-visible relative">
      <div className="max-w-7xl mx-auto">
        {/* Título */}
        <div className="text-center mb-2 lg:mb-6 relative overflow-visible">
          {/* decorative dots centered above title (absolute, no layout space) */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -top-3 transform -translate-x-1/2 z-20 flex items-center gap-2 pointer-events-none"
          >
            <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
            <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] drop-shadow-lg mb-2">
            Nuestros Sponsors
          </h2>
        </div>

        {/* Main Sponsor - Grande */}
        <div className="mb-0">
          <div className="grid grid-cols-1 gap-4">
            {sponsors.main.map((sponsor, index) => (
              <div
                key={index}
                className="mx-auto max-w-5xl w-full bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border border-yellow-500/30 rounded-xl py-3 lg:py-4 px-4 lg:px-6 hover:border-yellow-400 transition-all duration-300 shadow-md"
              >
                {/* Gold Sponsor dentro del cuadro */}
                <div className="text-center mb-2">
                  <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                    Gold Sponsor
                  </span>
                </div>

                <div className="flex flex-row items-center gap-2 sm:gap-4">
                  {/* Logo */}
                  <div className="flex-shrink-0 self-center transform translate-x-1">
                    <div className="w-16 h-16 sm:w-24 sm:h-24 lg:w-36 lg:h-36 bg-white/10 rounded-xl p-2 sm:p-3 lg:p-4">
                      <img
                        src={sponsor.logo}
                        alt={sponsor.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Información super reducida */}
                  <div className="flex-1 min-w-0 text-left pl-2 sm:pl-3 flex flex-col justify-center">
                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mb-1">
                      {sponsor.name}
                    </h3>

                    <p className="text-yellow-200 text-sm sm:text-base lg:text-lg font-medium mb-0">
                      {sponsor.slogan}
                    </p>

                    {/* Features pequeñas */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-2 mb-3">
                      {sponsor.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-2 bg-yellow-500/20 text-yellow-200 text-sm px-3 py-1 rounded-full"
                        >
                          <i className="bx bx-check-circle text-sm"></i>
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Botones reducidos (el botón de Google Play fue eliminado) */}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default SponsorsSection;
