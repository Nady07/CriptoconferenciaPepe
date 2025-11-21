const participationInfo = {
  titulo: "¿Quiénes pueden participar?",
  puntos: [
    {
      icon: "bx bx-check-circle",
      texto: "Personas de todas las edades (no hay límite de edad).",
    },
    {
      icon: "bx bx-check-circle",
      texto:
        "Estudiantes, desarrolladores, diseñadores, emprendedores y curiosos.",
    },
    {
      icon: "bx bx-check-circle",
      texto: "Participantes de cualquier ciudad de Bolivia y del extranjero.",
    },
    {
      icon: "bx bx-check-circle",
      texto: "No necesitas ser un experto. ¡Te ayudaremos a formar equipo!",
    },
  ],
};

const neonYellow = "text-[#e1f529]";

const WhoCanParticipate = () => {
  return (
    <section className="w-full mx-auto p-6 bg-gradient-to-r from-[#0b0f33] to-[#121744] text-white rounded-xl shadow-xl">
      <h2
        className={`text-4xl font-extrabold mb-10 text-center drop-shadow-lg ${neonYellow}`}
      >
        {participationInfo.titulo}
      </h2>

      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto list-none">
        {participationInfo.puntos.map(({ icon, texto }, idx) => (
          <li key={idx} className="flex items-center space-x-4">
            <i
              className={`${icon} text-2xl ${neonYellow}`}
              aria-hidden="true"
            />
            <span className="text-white/90 text-1xl font-semibold text-lg">
              {texto}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default WhoCanParticipate;
