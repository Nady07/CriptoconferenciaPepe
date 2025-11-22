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
    <footer className="bg-[#0b0b14] text-[#CCCCFF] pt-0 pb-8">
      {/* Secciones superiores (mantener estructura previa) */}
      <InfoSpaceApps />
      <WhyParticipateSpaceApps />
      <SponsorsSection />
      <EventSchedule />
      <SectionSponsor />
      <OrganizersSection />
      <AlliesSection />

      {/* Footer principal - diseño centrado como en la referencia */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col items-center text-center py-6">
          <a href="/" className="inline-flex flex-col items-center gap-2">
            <img src="/Logo_Horizontal.png" className="h-14 w-auto object-contain" alt="Criptoconferencia" />
          </a>

          <p className="text-[#6769ac] text-sm mt-3">Empresas e instituciones que hacen posible este evento</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center py-6">
          {[
            { title: "Recursos", links: [{ name: "Eventos", href: "/" }] },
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
              <ul className="flex flex-col gap-2 items-center">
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

        <div className="flex flex-col items-center gap-4 py-4">
          <div className="flex items-center gap-6">
            <a href="https://www.instagram.com/cripto_conf/" target="_blank" rel="noopener noreferrer" className="text-[#CCCCFF] hover:text-[#0776FE] text-2xl">
              <i className="bx bxl-instagram"></i>
            </a>
            <a href="https://x.com/cripto_conf" target="_blank" rel="noopener noreferrer" className="text-[#CCCCFF] hover:text-[#0776FE] text-2xl">
              <i className="bx bxl-twitter"></i>
            </a>
          </div>

          <div className="text-center text-sm text-[#CCCCFF]">
            <div>© 2025 Criptoconferencia. Todos los derechos reservados.</div>
            <div>
              Desarrollado por <a href="https://www.linkedin.com/in/lpericena/" className="text-[#0776FE] hover:text-[#0769E2]">Luishiño</a> y <a href="https://www.linkedin.com/in/nadia-carvajal-1763a2270/" className="text-[#0776FE] hover:text-[#0769E2]">Nadia</a>
            </div>
          </div>
        </div>
      </div>

      <ScrollToTopButton />
    </footer>
  );
};

export default Footer;
