import { useState } from "react";

const benefitsInfo = {
  titulo: "Beneficios para Participantes",
  beneficios: [
    { icon: "bx bx-check-circle", texto: "Participación 100% gratuita." },
    {
      icon: "bx bx-food-menu",
      texto: "Alimentación completa durante los 2 días.",
    },
    { icon: "bx bx-bed", texto: "Espacio opcional para dormir en el campus." },
    { icon: "bx bx-id-card", texto: "Credencial oficial del evento." },
    {
      icon: "bx bx-certification",
      texto: "Certificado digital de participación.",
    },
    {
      icon: "bx bx-user-voice",
      texto: "Mentorías personalizadas con expertos.",
    },
    { icon: "bx bx-briefcase", texto: "Workshops técnicos y de negocio." },
    { icon: "bx bx-gift", texto: "Premios sorpresa exclusivos." },
    {
      icon: "bx bx-group",
      texto: "Networking con otros participantes y empresas.",
    },
  ],
};

const neonYellow = "text-[#e1f529]";

const BenefitsForParticipants = () => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  return (
    <section className="max-w-5xl mx-auto p-6 text-white rounded-xl shadow-xl">
      <h2
        className={`text-4xl font-extrabold mb-12 text-center drop-shadow-lg ${neonYellow}`}
      >
        {benefitsInfo.titulo}
      </h2>

      <ul className="mx-auto relative">
        {benefitsInfo.beneficios.map(({ icon, texto }, idx) => (
          <li
            key={idx}
            className={`flex items-center gap-3 mb-4 relative rounded-md px-3 py-2
        ${selectedIdx === idx ? " " : ""}
      `}
            onClick={() => setSelectedIdx(idx === selectedIdx ? null : idx)}
            aria-pressed={selectedIdx === idx}
          >
            {/* Línea vertical */}
            {idx !== benefitsInfo.beneficios.length - 1 && (
              <span
                className="absolute left-5 top-8 border-l-2 border-[#e1f529] opacity-40"
                style={{ height: "calc(100% + 0.8rem)" }}
                aria-hidden="true"
              />
            )}

            {/* Ícono mediano con borde */}
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-full border-2 bg-[#121744] shrink-0 transition
          ${
            selectedIdx === idx
              ? "border-[#e1f529] text-[#e1f529]"
              : `border-[#e1f529] ${neonYellow}`
          }
        `}
            >
              <i className={`${icon} text-lg`} aria-hidden="true" />
            </div>

            {/* Texto más grande y legible */}
            <p className="text-white font-semibold text-lg leading-snug">
              {texto}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default BenefitsForParticipants;
