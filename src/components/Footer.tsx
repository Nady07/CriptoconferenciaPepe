import ScrollToTopButton from "./ScrollToTopButton";
import PartnersSection from "./PartnersSection";
// import EventStats from "./EventStats";
import EventSchedule from "./EventSchedule";
import InfoSpaceApps from "./InfoSpaceApps";
// import WhoCanParticipate from "./WhoCanParticipate";
// import BenefitsForParticipants from "./BenefitsForParticipants";
import OrganizersSection from "./OrganizersSection";
import WhyParticipateSpaceApps from "./WhyParticipateSpaceApps";
const Footer = () => {
  return (
      <footer className="bg-[#111122] text-[#CCCCFF] py-8">
      <InfoSpaceApps />
      {/* <WhoCanParticipate /> */}
      {/* <BenefitsForParticipants /> */}

      <WhyParticipateSpaceApps />
      <PartnersSection />
      {/* <EventStats /> */}
      <EventSchedule />
            <OrganizersSection />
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
                    href: "/eventos",
                  },
                  {
                    name: "Comunidad",
                    href: "https://t.me/criptocomunidad",
                  },
                ],
              },
              {
                title: "Síguenos",
                links: [
                  {
                    name: "Facebook",
                    href: "https://www.facebook.com/criptoconferencia",
                  },
                  {
                    name: "Instagram",
                    href: "https://www.instagram.com/criptoconferencia",
                  },
                  {
                    name: "Twitter",
                    href: "https://twitter.com/criptoevent",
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
              <div key={section.title} className="text-center md:text-left ">
                <h2 className="mb-4 text-sm font-semibold uppercase text-[#FFFFFF]">
                  {section.title}
                </h2>
                <ul>
                  {section.links.map((link) => (
                    <li key={link.name} className="mb-2">
                      <a
                        href={link.href}
                        target="_blank"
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
          <span className="text-sm text-[#CCCCFF]">
            © 2025 Criptoconferencia Santa Cruz. Todos los derechos reservados.
            Desarrollado por{" "}
            <a
              href="https://www.linkedin.com/in/lpericena/"
              target="_blank"
              className="text-[#0776FE] hover:text-[#0769E2] transition-colors"
            >
              Luishiño
            </a>{" "}
          </span>

          {/* Redes sociales */}
          <div className="flex space-x-5 mt-4 sm:mt-0">
            {[
              {
                href: "https://www.facebook.com/criptoconferencia",
                icon: "bxl-facebook",
                label: "Facebook",
              },
              {
                href: "https://www.instagram.com/criptoconferencia",
                icon: "bxl-instagram",
                label: "Instagram",
              },
              {
                href: "https://twitter.com/criptoevent",
                icon: "bxl-twitter",
                label: "Twitter",
              },
              {
                href: "https://t.me/criptocomunidad",
                icon: "bxl-telegram",
                label: "Telegram",
              },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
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