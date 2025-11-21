import ScrollToTopButton from "./ScrollToTopButton";
import PartnersSection from "./PartnersSection";
import AlliesSection from "./AlliesSection";

// import EventStats from "./EventStats";
import EventSchedule from "./EventSchedule";
import InfoSpaceApps from "./InfoSpaceApps";
// import WhoCanParticipate from "./WhoCanParticipate";
// import BenefitsForParticipants from "./BenefitsForParticipants";
import OrganizersSection from "./OrganizersSection";
import WhyParticipateSpaceApps from "./WhyParticipateSpaceApps";
import SectionSponsor from "./SectionSponsor";
import SponsorsSection from "./SponsorsSection";

const Footer = () => {
  return (
    <footer className="bg-[#111122] text-[#CCCCFF] py-8">
      <InfoSpaceApps />
      {/* <WhoCanParticipate /> */}
      {/* <BenefitsForParticipants /> */}
      
      <WhyParticipateSpaceApps />
            <SponsorsSection />
      <PartnersSection />

      {/* <EventStats /> */}
      <EventSchedule />

<SectionSponsor />

      <OrganizersSection />
      <AlliesSection />
            
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center md:flex-row md:justify-between md:text-left">
          {/* Logo */}
          <div className="mb-6 md:mb-0 flex flex-col items-center md:items-start">
            <a href="/" className="flex items-center space-x-3">
              <img
                src="/Logo_Horizontal.png"
                className="h-14"
                alt="Criptoconferencia Santa Cruz"
              />
            </a>
          </div>

          {/* Enlaces organizados por sección */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
            {[
              {
                title: "Recursos",
                links: [
                  {
                    name: "Eventos",
                    href: "/",
                  },
                ],
              },
              {
                title: "Síguenos",
                links: [
                  {
                    name: "Instagram",
                    href: "https://www.instagram.com/cripto_conf/",
                  },
                  {
                    name: "Twitter / X",
                    href: "https://x.com/cripto_conf",
                  },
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
              <div key={section.title} className="text-center md:text-left">
                <h2 className="mb-4 text-sm font-semibold uppercase text-[#FFFFFF]">
                  {section.title}
                </h2>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.name} className="mb-2">
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#0776FE] transition-colors duration-200 text-[#CCCCFF]"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Línea divisoria */}
        <hr className="my-6 border-[#0769E2]/30" />

        <div className="flex flex-col items-center justify-center text-center sm:flex-row sm:justify-between">
<span className="text-sm text-[#CCCCFF] text-center block leading-relaxed">
  © 2025 Criptoconferencia. Todos los derechos reservados.  
  Desarrollado por{" "}
  <a
    href="https://www.linkedin.com/in/lpericena/"
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#0776FE] hover:text-[#0769E2] font-medium transition-colors"
  >
    Luishiño
  </a>
  {" "}y{" "}
  <a
    href="https://www.linkedin.com/in/nadia-carvajal-1763a2270/" 
    target="_blank"
    rel="noopener noreferrer"
    className="text-[#0776FE] hover:text-[#0769E2] font-medium transition-colors"
  >
    Nadia
  </a>
</span>


          {/* Redes sociales */}
          <div className="flex space-x-5 mt-4 sm:mt-0">
            {[
              {
                href: "https://www.instagram.com/cripto_conf/",
                icon: "bxl-instagram",
                label: "Instagram",
              },
              {
                href: "https://x.com/cripto_conf",
                icon: "bxl-twitter",
                label: "Twitter / X",
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#CCCCFF] hover:text-[#0776FE] text-xl transition-colors duration-300"
                aria-label={social.label}
              >
                <i className={`bx ${social.icon}`}></i>
              </a>
            ))}
          </div>
        </div>
      </div>

            
      <ScrollToTopButton />
    </footer>
  );
};

export default Footer;
