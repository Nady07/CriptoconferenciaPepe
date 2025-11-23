import { useRef } from "react";
import DevList from "../components/DevList";
import BannerImage from "/mentores/banner.png?url"; // usar la URL pública (archivo en `public/mentores`)

const MentorsPage = () => {
  const mentorsRef = useRef<HTMLDivElement>(null);

  const scrollToMentors = () => {
    mentorsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative">
      {/* Banner superior */}
      <div className="relative w-full h-64 md:h-96 overflow-hidden">
        <img
          src={BannerImage}
          alt="Conoce a nuestros mentores"
          className="w-full h-full sm:h-72 md:h-96 lg:h-[500px] xl:h-[600px] object-cover object-center brightness-75"
        />

        <div className="absolute inset-0  flex flex-col justify-center items-center px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#E1F529] drop-shadow-lg mb-2">
            ¡Conoce a nuestros Mentores!
          </h1>
          <p className="text-white/80 max-w-3xl leading-relaxed text-lg md:text-xl mb-4">
            Los expertos que guían y apoyan a los participantes en cada etapa
            del desafío, compartiendo experiencia y conocimiento.
          </p>
          <button
            onClick={scrollToMentors}
            className="px-5 py-2 bg-[#E1F529] hover:bg-[#c9dc12] text-[#191B39] font-medium rounded-lg transition-colors"
          >
            Ver Mentores
          </button>
        </div>
      </div>

      {/* Sección de mentores */}
      <section
        ref={mentorsRef}
        className="p-8 bg-gradient-to-r from-[#0b0f33] to-[#121744]"
      >
        <DevList />
      </section>
    </section>
  );
};

export default MentorsPage;
