import { useState, useEffect, useRef } from "react";

interface Lead {
  id: number;
  name: string;
  role: string;
  image: string;
  tags?: string[];
  twitter?: string;
  linkedin?: string;
  year?: string;
}

const originalLeads: Lead[] = [
  {
    id: 1,
    name: "Luishiño Pericena",
    role: "Local Leads",
    image: "/leads/LuishinoPericena.jpg",
    tags: ["Desarrollo", "React", "typescript"],
    twitter: "@Lpericena",
    linkedin: "lpericena/",
    year: "2025",
  },

  {
    id: 2,
    name: "Ariane Somoza",
    role: "Local Leads",
    image: "/leads/ArianeSomoza.jpg",
    tags: ["Marketing", "Redes Sociales", "Promoción"],
    year: "2025",
    linkedin: "ariane-somoza-rocha/",
  },
  {
    id: 3,
    name: "Valeria Peralta Vasquez",
    role: "Local Leads",
    image: "/leads/ValeriaPeraltaVasquez.jpg",
    tags: ["Diseño", "UI/UX", "Creatividad"],
    year: "2025",
    linkedin: "valeriapve8/",
  },
  {
    id: 4,
    name: "Susana Camacho Lobo",
    role: "Local Leads",
    image: "/leads/SusanaCamachoLobo.jpg",
    tags: ["Organización", "Planificación", "Gestión"],
    year: "2023",
    linkedin: "susanacamacholobo/",
  },
  {
    id: 5,
    name: "Nicolas Crespo",
    role: "Local Leads",
    image: "/leads/Nicolas.jpg",
    tags: ["Soporte", "Técnica", "Coordinación"],
    year: "2023",
    linkedin: "nicolascresposuarez/",
  },
  {
    id: 6,
    name: "Wendy Nayeli",
    role: "Local Leads",
    image: "/leads/logo.png",
    tags: ["Logística", "Transporte", "2025"],
    year: "2025",
  },
  {
    id: 7,
    name: "Andrea Laruta",
    role: "Local Leads",
    image: "/leads/AndreaLaruta.jpg",
    tags: ["Relaciones", "Comunicación", "Networking"],
    year: "2025",
    linkedin: "andrealaruta/",
  },
  {
    id: 8,
    name: "Mariangela Peralta Velásquez",
    role: "Local Leads",
    image: "/leads/logo.png",
    tags: ["Relaciones", "Comunicación", "2025"],
    year: "2025",
  },
];

// Función para mezclar array aleatoriamente (Fisher-Yates algorithm)
const shuffleArray = <T,>(array: T[]): T[] => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

const LeadsPage = () => {
  const [current, setCurrent] = useState(0);
  const [leads, setLeads] = useState<Lead[]>([]);
  const membersRef = useRef<HTMLDivElement>(null);

  // Mezclar leads aleatoriamente al cargar el componente
  useEffect(() => {
    setLeads(shuffleArray(originalLeads));
  }, []);

  // Función para desplazarse a la sección de miembros
  const scrollToMembers = () => {
    membersRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="relative w-full min-h-screen overflow-hidden"
      style={{ backgroundColor: "#191B39" }}
    >
      {/* Banner de fondo con imagen espacial */}
      <div className="relative w-full h-[480px] md:h-[450px] rounded-b-3xl overflow-hidden shadow-2xl border-b-2 border-[#E1F529]/60">
        {/* Fondo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://spaceappssantacruz.web.app/leads/banner1.png')",
          }}
        ></div>
        {/* Gradiente oscuro para contraste */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#191B39]"></div>

        {/* Contenido central */}
        <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
          {/* Título */}
          <h1 className="text-3xl md:text-4xl font-extrabold text-white drop-shadow-lg">
            <span className="text-[#E1F529]">Space Apps </span>
            Local Leads <span className="text-[#E1F529]">Santa Cruz</span>
          </h1>
          <p className="text-[#E1F529] text-md md:text-lg font-medium mt-2">
            Nuestra Tripulación a través del tiempo
          </p>

          {/* Botones de navegación */}
          <div className="flex flex-col sm:flex-row gap-4 mt-6">
            <button
              onClick={scrollToMembers}
              className="px-5 py-2 bg-[#E1F529] hover:bg-[#c9dc12] text-[#191B39] font-medium rounded-lg transition-colors"
            >
              Conoce a nuestro equipo
            </button>
          </div>
        </div>

        {/* Sedes abajo */}
        <div className="absolute bottom-4 inset-x-0 flex justify-center gap-8 items-center z-20">
          {/* UPB 2023 */}
          <div className="flex flex-col items-center">
            <img
              src="./logo/upb.png"
              alt="UPB"
              className="h-12 md:h-14 object-contain drop-shadow-lg"
            />
            <span className="text-white text-sm mt-1">UPB 2023</span>
          </div>
          {/* UCB 2025-2025 */}
          <div className="flex flex-col items-center">
            <img
              src="./logo/ucb.png"
              alt="UCB"
              className="h-12 md:h-14 object-contain drop-shadow-lg"
            />
            <span className="text-white text-sm mt-1">UCB 2025-2025</span>
          </div>
        </div>
      </div>

      {/* Efecto de estrellas */}
      <div className="absolute inset-0 z-0">
        {[...Array(80)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-white animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              width: `${Math.random() * 2}px`,
              height: `${Math.random() * 2}px`,
              animationDuration: `${2 + Math.random() * 5}s`,
              opacity: `${0.3 + Math.random() * 0.7}`,
            }}
          ></div>
        ))}
      </div>

      {/* Sección de Miembros */}
      <div
        ref={membersRef}
        className="relative z-10 flex flex-col items-center px-4 pt-8 pb-12 gap-6"
      >
        {/* Tarjeta de presentación */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {leads.map((lead, idx) => (
            <div
              key={idx}
              className="relative w-full backdrop-blur-md rounded-xl shadow-lg p-6 border"
              style={{ backgroundColor: "#242748", borderColor: "#E1F52930" }}
            >
              {/* Año de incorporación */}
              {/* <div
        className="absolute -top-3 left-1/2 transform -translate-x-1/2 text-[#191B39] font-bold px-3 py-1 rounded-full text-xs"
        style={{ backgroundColor: '#E1F529' }}
      >
        Incorporado en {lead.year}
      </div> */}

              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Imagen */}
                <div className="relative">
                  <div
                    className="relative w-32 h-32 rounded-full overflow-hidden"
                    style={{ border: "4px solid #E1F529" }}
                  >
                    <img
                      src={lead.image}
                      alt={lead.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-[#E1F529] font-bold px-3 py-1 rounded-full text-xs whitespace-nowrap shadow-lg border"
                    style={{
                      backgroundColor: "#191B39",
                      borderColor: "#E1F529",
                    }}
                  >
                    {lead.role}
                  </div>
                </div>

                {/* Información */}
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-xl font-bold text-white mb-2">
                    {lead.name}
                  </h2>

                  {/* Etiquetas */}
                  <div className="flex flex-wrap gap-2 justify-center md:justify-start mb-4">
                    {lead.tags?.map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded-full text-xs font-medium"
                        style={{ backgroundColor: "#191B39", color: "#E1F529" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Redes sociales */}
                  <div className="flex gap-3 text-lg justify-center md:justify-start">
                    {lead.twitter && (
                      <a
                        href={`https://twitter.com/${lead.twitter.replace("@", "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#E1F529] hover:text-[#c9dc12] transition transform hover:scale-110"
                      >
                        <i className="bx bxl-twitter"></i>
                      </a>
                    )}
                    {lead.linkedin && (
                      <a
                        href={`https://linkedin.com/in/${lead.linkedin}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#E1F529] hover:text-[#c9dc12] transition transform hover:scale-110"
                      >
                        <i className="bx bxl-linkedin"></i>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Miniaturas de leads */}
        <div className="mt-8">
          <h3 className="text-[#E1F529] text-center text-md font-semibold mb-3">
            Selecciona un Tripulante
          </h3>
          <div className="flex gap-3 justify-center overflow-x-auto pb-2 px-2">
            {leads.map((lead, idx) => (
              <div
                key={lead.id}
                onClick={() => setCurrent(idx)}
                className={`flex flex-col items-center cursor-pointer transition-all ${
                  current === idx
                    ? "transform scale-110 rounded-xl"
                    : "opacity-80 hover:opacity-100"
                }`}
                style={
                  current === idx ? { boxShadow: "0 0 0 2px #E1F529" } : {}
                }
              >
                <div className="relative">
                  <div
                    className={`absolute inset-0 rounded-full ${
                      current === idx ? "animate-ping opacity-20" : ""
                    }`}
                    style={{ backgroundColor: "#E1F529" }}
                  ></div>
                  <img
                    src={lead.image}
                    alt={lead.name}
                    className="w-12 h-12 rounded-full object-cover shadow"
                    style={{ border: "2px solid #E1F529" }}
                  />
                </div>
                <span className="text-white text-xs mt-1 font-medium text-center max-w-14 truncate">
                  {lead.name.split(" ")[0]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Elemento decorativo de órbita */}
        <div className="mt-8 w-64 opacity-50">
          <svg viewBox="0 0 500 100" className="w-full">
            <path
              d="M0,50 Q250,0 500,50"
              fill="none"
              stroke="#E1F529"
              strokeWidth="2"
              strokeDasharray="6,6"
            />
            <circle cx="250" cy="50" r="4" fill="#E1F529" />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default LeadsPage;
