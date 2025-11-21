import { useState } from "react";

interface Activity {
  time: string;
  category: string;
  title: string;
  speaker?: string;
  type: string;
  icon: string;
}

interface ScheduleDay {
  day: string;
  date: string;
  activities: Activity[];
}

const schedule: ScheduleDay[] = [
  {
    day: "VIERNES 6 DE DICIEMBRE",
    date: "6 de Diciembre 2025",
    activities: [
      {
        time: "14:30",
        category: "Registro",
        title: "Acreditación de entradas",
        type: "Registro",
        icon: "bx bx-user-check",
      },
      {
        time: "15:00",
        category: "Inauguración",
        title: "Apertura de la cripto conferencia",
        speaker: "Alison Berbetty",
        type: "Inauguración",
        icon: "bx bx-microphone",
      },
      {
        time: "15:15",
        category: "Conferencia",
        title: "Adopción empresarial de bitcoin",
        speaker: "Leopoldo Bebchuk – Jefe de producto de MicroStrategy",
        type: "Conferencia",
        icon: "bx bx-trending-up",
      },
      {
        time: "15:45",
        category: "Conferencia",
        title: "Tokenización",
        speaker: "Huascar Miranda – Gerente de Blockchain Consultora",
        type: "Conferencia",
        icon: "bx bx-coin",
      },
      {
        time: "16:15",
        category: "Panel",
        title: "Panel: Ecosistema Boliviano de blockchain y cripto",
        speaker:
          "Huascar Miranda, Gabriela Melendres, Fritz Reckling, Cecilia Contreras",
        type: "Panel",
        icon: "bx bx-group",
      },
      {
        time: "16:45",
        category: "Conferencia",
        title: "Charla: Cómo progresar con cripto en tiempos de crisis",
        speaker: "Pedro Rey – CriptoEducador",
        type: "Conferencia",
        icon: "bx bx-chart",
      },
      {
        time: "17:15",
        category: "Networking",
        title: "COFFEE BREAK Y NETWORKING",
        type: "Networking",
        icon: "bx bx-coffee",
      },
      {
        time: "17:30",
        category: "Panel",
        title: "Panel: Regulación y desafíos para la adopción",
        speaker:
          "Ph.D.c. F. Fabian Espinoza, Mtr Wilson Veliz, Economista Wilbur Brun",
        type: "Panel",
        icon: "bx bx-balance",
      },
      {
        time: "18:00",
        category: "Conferencia",
        title: "Charla sobre Meru APP",
        speaker: "Carlos Neira – CoFounder Meru",
        type: "Conferencia",
        icon: "bx bx-mobile",
      },
      {
        time: "18:30",
        category: "Panel",
        title: "Panel: Actualidad y proyección a futuro",
        speaker: "Samuel Doria Medina, Regulador invitado",
        type: "Panel",
        icon: "bx bx-globe",
      },
      {
        time: "19:00",
        category: "Conferencia",
        title: "Bitget exchange y P2P",
        speaker: "Representante de Bitget Exchange",
        type: "Conferencia",
        icon: "bx bx-transfer",
      },
      {
        time: "19:30",
        category: "Panel",
        title: "Panel de expositores",
        type: "Panel",
        icon: "bx bx-user-voice",
      },
      {
        time: "20:00",
        category: "Clausura",
        title: "Cierre del evento a cargo de organizadores",
        type: "Clausura",
        icon: "bx bx-flag",
      },
    ],
  },
];

const EventSchedule = () => {
  const currentSchedule = schedule[0];
  const [activeSession, setActiveSession] = useState<"morning" | "afternoon">(
    "morning",
  );

  if (!currentSchedule) {
    return (
      <section className="min-h-screen bg-[#191932] text-white flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-white">
            No hay programación disponible
          </h2>
          <p className="text-[#1753e2] mt-2">
            Próximamente se publicará el cronograma
          </p>
        </div>
      </section>
    );
  }

  const { activities, date } = currentSchedule;

  // Dividir actividades en mañana y tarde
  const morningActivities = activities.filter((activity) => {
    const hour = parseInt(activity.time.split(":")[0]);
    return hour < 17;
  });

  const afternoonActivities = activities.filter((activity) => {
    const hour = parseInt(activity.time.split(":")[0]);
    return hour >= 17;
  });

  // SVG de elementos cripto
  const CryptoBackground = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Bitcoin Symbol */}
      <svg
        className="absolute top-10 left-10 w-8 h-8 text-[#1753e2]/20"
        viewBox="0 0 24 24"
      >
        <path
          fill="currentColor"
          d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 18a8 8 0 1 1 8-8 8 8 0 0 1-8 8z"
        />
        <path fill="currentColor" d="M13 7h-2v4H7v2h4v4h2v-4h4v-2h-4V7z" />
      </svg>

      {/* Blockchain Nodes */}
      <svg
        className="absolute top-20 right-20 w-6 h-6 text-[#6769ac]/20"
        viewBox="0 0 24 24"
      >
        <circle cx="4" cy="12" r="2" fill="currentColor" />
        <circle cx="12" cy="12" r="2" fill="currentColor" />
        <circle cx="20" cy="12" r="2" fill="currentColor" />
        <line
          x1="6"
          y1="12"
          x2="10"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="14"
          y1="12"
          x2="18"
          y2="12"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>

      {/* Crypto Chart */}
      <svg
        className="absolute bottom-20 left-20 w-8 h-8 text-[#6769ac]/20"
        viewBox="0 0 24 24"
      >
        <polyline
          points="3,14 7,10 11,14 15,8 19,12 21,10"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        />
      </svg>

      {/* Network */}
      <svg
        className="absolute bottom-10 right-10 w-6 h-6 text-[#1753e2]/20"
        viewBox="0 0 24 24"
      >
        <circle cx="12" cy="6" r="2" fill="currentColor" />
        <circle cx="18" cy="12" r="2" fill="currentColor" />
        <circle cx="6" cy="12" r="2" fill="currentColor" />
        <circle cx="12" cy="18" r="2" fill="currentColor" />
        <line
          x1="12"
          y1="8"
          x2="12"
          y2="16"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="8.5"
          y1="10.5"
          x2="15.5"
          y2="13.5"
          stroke="currentColor"
          strokeWidth="1"
        />
        <line
          x1="8.5"
          y1="13.5"
          x2="15.5"
          y2="10.5"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
    </div>
  );

  // Componente para renderizar una actividad
  const ActivityItem = ({
    activity,
    idx,
  }: {
    activity: Activity;
    idx: number;
  }) => (
    <div
      key={idx}
      className="bg-white/5 rounded-xl p-4 border border-white/10 hover:border-[#1753e2]/30 transition-all duration-200 hover:transform hover:scale-[1.01] backdrop-blur-sm"
    >
      <div className="space-y-2">
        {/* Fila superior - Hora y Categoría */}
        <div className="flex justify-between items-center">
          <span className="font-mono text-[#1753e2] font-bold text-sm">
            {activity.time}
          </span>
          <span className="text-white font-semibold text-xs bg-[#1753e2]/20 px-2 py-1 rounded">
            {activity.category}
          </span>
        </div>

        {/* Fila media - Título */}
        <div>
          <h3 className="text-white font-medium text-sm leading-tight">
            {activity.title}
          </h3>
        </div>

        {/* Fila inferior - Speaker y Tipo */}
        <div className="flex justify-between items-center">
          {activity.speaker && (
            <p className="text-[#6769ac] text-xs leading-relaxed flex-1 pr-2">
              {activity.speaker}
            </p>
          )}
          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium bg-[#1753e2]/10 text-[#6769ac] border border-[#1753e2]/20">
            <i className={`${activity.icon} text-xs`}></i>
            <span>{activity.type}</span>
          </span>
        </div>
      </div>
    </div>
  );

  // Componente para el selector de sesiones (botones)
  const SessionSelector = () => (
    <div className="flex justify-center mb-6">
      <div className="bg-[#141427] rounded-xl p-1 flex border border-[#373C84]">
        <button
          onClick={() => setActiveSession("morning")}
          className={`px-2 py-2 rounded-lg font-medium transition-all duration-200 ${
            activeSession === "morning"
              ? "bg-[#1753e2] text-white shadow-lg"
              : "text-[#6769ac] hover:text-white"
          }`}
        >
          Sala principal
        </button>
        <button
          onClick={() => setActiveSession("afternoon")}
          className={`px-2 py-2 rounded-lg font-medium transition-all duration-200 ${
            activeSession === "afternoon"
              ? "bg-[#1753e2] text-white shadow-lg"
              : "text-[#6769ac] hover:text-white"
          }`}
        >
          Sala de talleres
        </button>
      </div>
    </div>
  );

  return (
    <section
      id="cronograma"
      className="min-h-screen bg-gradient-to-br from-[#141427] to-[#191932] text-white relative overflow-hidden"
    >
      <CryptoBackground />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-2 h-2 bg-[#1753e2] rounded-full animate-pulse"></div>
            <span className="text-[#1753e2] text-sm font-semibold">
              CONFERENCIA CRIPTO 2025
            </span>
            <div className="w-2 h-2 bg-[#6769ac] rounded-full animate-pulse"></div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-4 sm:mb-6 text-[#FFFFFF] drop-shadow-lg">
            Cronograma del Evento
          </h2>
          <div className="flex items-center justify-center gap-4 text-sm text-[#6769ac]">
            <div className="flex items-center gap-1">
              <i className="bx bx-calendar text-xs"></i>
              <span>{date}</span>
            </div>
            <div className="w-1 h-1 bg-[#1753e2] rounded-full"></div>
            <div className="flex items-center gap-1">
              <i className="bx bx-time text-xs"></i>
              <span>14:30 - 20:00</span>
            </div>
          </div>
        </div>

        {/* Selector de sesiones */}
        <SessionSelector />

        {/* Vista de escritorio - dos columnas */}
        <div className="hidden lg:grid grid-cols-2 gap-1">
          {/* Columna izquierda - Mañana */}
          <div className="flex-1">
            <div className="space-y-3 lg:pr-4">
              {morningActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} idx={idx} />
              ))}
            </div>
          </div>

          {/* Columna derecha - Tarde */}
          <div className="flex-1">
            <div className="space-y-3 lg:pl-4">
              {afternoonActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} idx={idx} />
              ))}
            </div>
          </div>
        </div>

        {/* Vista móvil - una columna con selector */}
        <div className="lg:hidden">
          {activeSession === "morning" && (
            <div className="space-y-3">
              {morningActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} idx={idx} />
              ))}
            </div>
          )}

          {activeSession === "afternoon" && (
            <div className="space-y-3">
              {afternoonActivities.map((activity, idx) => (
                <ActivityItem key={idx} activity={activity} idx={idx} />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="text-center mt-8 pt-6 border-t border-white/10">
          <div className="flex flex-wrap justify-center gap-6 text-xs text-[#6769ac]">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#1753e2] rounded-full"></div>
              <span>Conferencias</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#6769ac] rounded-full"></div>
              <span>Paneles</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#444484] rounded-full"></div>
              <span>Networking</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#150d77] rounded-full"></div>
              <span>Inauguración</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-[#373C84] rounded-full"></div>
              <span>Clausura</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EventSchedule;
