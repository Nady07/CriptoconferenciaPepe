const SponsorsSection = () => {
  const sponsors = {
    main: [
      {
        name: "Meru",
        logo: "../sponsors/meru.png",
        slogan: "Tu billetera digital en Bolivia",
        description: "La app más confiable para gestionar tus criptoactivos y realizar transacciones seguras",
        features: ["Cripto & Bolivianos", "Transacciones instantáneas", "Seguridad avanzada"],
        badge: "Main Sponsor"
      }
    ],
    gold: [
      {
        name: "Google Play",
        icon: "bxl-play-store",
        description: "Disponible en",
        platform: "Android",
        url: "https://play.google.com/store/apps/details?id=com.getmeru.app&pcampaignid=web_share",
        badge: "Gold Sponsor",
        buttonText: "Descargar"
      },
      {
        name: "App Store",
        icon: "bxl-apple",
        description: "Próximamente en",
        platform: "iOS",
        url: "#",
        badge: "Gold Sponsor",
        buttonText: "Notificarme"
      }
    ],
    silver: [
      {
        name: "Sitio Web",
        icon: "bxs-globe",
        description: "Visita nuestro",
        url: "https://meru.finance",
        badge: "Silver Sponsor"
      },
      {
        name: "GitHub",
        icon: "bxl-github",
        description: "Código abierto en",
        url: "https://github.com/meru-app",
        badge: "Silver Sponsor"
      },
      {
        name: "Discord",
        icon: "bxl-discord-alt",
        description: "Comunidad en",
        url: "https://discord.gg/meru",
        badge: "Silver Sponsor"
      },
      {
        name: "Twitter",
        icon: "bxl-twitter",
        description: "Síguenos en",
        url: "https://twitter.com/getmeru",
        badge: "Silver Sponsor"
      },
      {
        name: "Telegram",
        icon: "bxl-telegram",
        description: "Únete a",
        url: "https://t.me/meruapp",
        badge: "Silver Sponsor"
      },
      {
        name: "YouTube",
        icon: "bxl-youtube",
        description: "Tutoriales en",
        url: "https://youtube.com/meru",
        badge: "Silver Sponsor"
      }
    ]
  };

  const handleExternalLink = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section className="w-full bg-gradient-to-br from-[#222244] via-[#1a1a33] to-[#111122] py-1 sm:py-2 px-2 text-white overflow-hidden relative">
    
      <div className="max-w-6xl mx-auto">
        
        {/* Título */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#FFFFFF] drop-shadow-lg mb-2">
            Nuestros Sponsors
          </h2>
          <p className="text-gray-300 text-sm sm:text-base">
            Con el apoyo de nuestros increíbles partners
          </p>
        </div>

        {/* Main Sponsor - Grande */}
        <div className="mb-6">
          <div className="grid grid-cols-1 gap-4">
            {sponsors.main.map((sponsor, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-yellow-500/20 to-yellow-600/10 border border-yellow-500/30 rounded-xl p-5 sm:p-6 hover:border-yellow-400 transition-all duration-300"
              >
                
                {/* Gold Sponsor dentro del cuadro */}
                <div className="text-center mb-3">
                  <span className="inline-block bg-gradient-to-r from-yellow-400 to-yellow-600 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                    Gold Sponsor
                  </span>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-4">

                  {/* Logo */}
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white/10 rounded-xl p-3">
                      <img
                        src={sponsor.logo}
                        alt={sponsor.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  </div>

                  {/* Información super reducida */}
                  <div className="flex-1 text-center lg:text-left">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
                      {sponsor.name}
                    </h3>

                    <p className="text-yellow-200 text-xs sm:text-sm font-medium mb-2">
                      {sponsor.slogan}
                    </p>

                    {/* Features pequeñas */}
                    <div className="flex flex-wrap justify-center lg:justify-start gap-1 mb-3">
                      {sponsor.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 bg-yellow-500/20 text-yellow-200 text-[10px] px-2 py-0.5 rounded-full"
                        >
                          <i className="bx bx-check-circle text-xs"></i>
                          {feature}
                        </span>
                      ))}
                    </div>

                    {/* Botones reducidos + logo Play negro */}
                    <div className="flex flex-col sm:flex-row gap-2 justify-center lg:justify-start">

                      <button
                        onClick={() =>
                          handleExternalLink(
                            "https://play.google.com/store/apps/details?id=com.getmeru.app&pcampaignid=web_share"
                          )
                        }
                        className="inline-flex items-center justify-center gap-2 bg-black hover:bg-neutral-900 text-white font-medium px-4 py-2 rounded-lg text-xs transition-all hover:scale-105"
                      >
                        <i className="bx bxl-play-store text-lg"></i>
                        <span>Google Play</span>
                      </button>

                    </div>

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