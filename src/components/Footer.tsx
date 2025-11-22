import ScrollToTopButton from "./ScrollToTopButton";
import AlliesSection from "./AlliesSection";
import EventSchedule from "./EventSchedule";
import InfoSpaceApps from "./InfoSpaceApps";
import OrganizersSection from "./OrganizersSection";
import WhyParticipateSpaceApps from "./WhyParticipateSpaceApps";
import SectionSponsor from "./SectionSponsor";
import SponsorsSection from "./SponsorsSection";

const Footer = () => {
  return (
    <footer className="bg-[#0b0b14] text-[#CCCCFF] pt-0 pb-10 lg:pb-16">
      {/* Secciones superiores (mantener estructura previa) */}
      <InfoSpaceApps />
      <WhyParticipateSpaceApps />
      <SponsorsSection />
      <EventSchedule />
      <SectionSponsor />
      <OrganizersSection />
      <AlliesSection />

      {/* Footer principal - logo a la izquierda en pantallas grandes, menús a la derecha */}
      <div className="max-w-6xl mx-auto px-0 sm:px-6">
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-between py-6 gap-6">
          {/* Logo - a la izquierda en pantallas grandes */}
          <div className="flex-shrink-0">
            <a href="/" className="inline-flex items-center">
              <img src="/Logo_Horizontal.png" className="h-14 w-auto object-contain" alt="Criptoconferencia" />
            </a>
          </div>

          {/* Menús - a la derecha en pantallas grandes */}
          <div className="w-full lg:w-auto">
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-6 lg:gap-6 text-center lg:text-left">
              {[
                {
                  title: "Síguenos",
                  links: [
                    { name: "Instagram", href: "https://www.instagram.com/cripto_conf/" },
                    { name: "Twitter / X", href: "https://x.com/cripto_conf" },
                  ],
                },
                {
                  title: "Legal",
                  links: [
                    { name: "Política de Privacidad", href: "#" },
                    { name: "Términos y Condiciones", href: "#" },
                  ],
                },
              ].map((section) => (
                <div key={section.title} className="px-2">
                    <h3 className="text-sm font-semibold uppercase text-white mb-2">{section.title}</h3>
                    <ul className="flex flex-col gap-2 items-center lg:items-start">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <a href={link.href} target="_blank" rel="noopener noreferrer" className="text-[#CCCCFF] hover:text-[#0776FE] transition-colors text-sm">
                          {link.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
  
        <hr className="my-6 border-[#0769E2]/20" />
             { /* Sección inferior del footer */}
        <div className="grid grid-cols-1 lg:grid-cols-1 items-center gap-2 py-6">
          {/* Columna centro: copyright centrado */}
          <div className="text-center text-sm text-[#CCCCFF]">
            <div>© 2025 Criptoconferencia. Todos los derechos reservados.</div>
            <div>
              Desarrollado por <a href="https://www.linkedin.com/in/lpericena/" className="text-[#0776FE] hover:text-[#0769E2]">Luishiño</a> y <a href="https://www.linkedin.com/in/nadia-carvajal-1763a2270/" className="text-[#0776FE] hover:text-[#0769E2]">Nadia</a>
            </div>
          </div>

          {/* Columna derecha: redes sociales alineadas a la derecha */}
          <div className="grig grid-cols-1 lg:grid-col-1 flex items-center gap-4 py-2 justify-center">
            <a href="https://www.instagram.com/cripto_conf/" target="_blank" rel="noopener noreferrer" className="text-[#CCCCFF] hover:text-[#0776FE] text-2xl">
              <i className="bx bxl-instagram"></i>
            </a>
            <a href="https://x.com/cripto_conf" target="_blank" rel="noopener noreferrer" className="text-[#CCCCFF] hover:text-[#0776FE] text-2xl">
              <i className="bx bxl-twitter"></i>
            </a>
          </div>
        </div>
             { /* Espaciador inferior */}
        <div className="h-10 lg:h-16" aria-hidden="true" />
      </div>

      <ScrollToTopButton />
    </footer>
  );
};

export default Footer;
