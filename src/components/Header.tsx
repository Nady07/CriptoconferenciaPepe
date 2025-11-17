import { Link, useLocation } from "wouter";
import { useState } from "react";

const menuItems = [
  { label: "Inicio", path: "/", icon: "bx bx-home" },
  { label: "Cronograma", path: "#cronograma", icon: "bx bx-time" },
  { label: "Speakers", path: "/speakers", icon: "bx bx-user-check" },
  { label: "Organizadores", path: "#organizadores", icon: "bx bx-envelope" },
  {
    label: "Eventos",
    path: "/eventos",
    icon: "bx bx-calendar-event",
    subItems: [
      { label: "Tienda", path: "/", icon: "bx bx-cart-alt" },
    ],
  },
];

const Header = () => {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  const handleNav = (path: string) => {
    // Si es un hash (como #cronograma), hacer scroll suave a la sección
    if (path.startsWith('#')) {
      const sectionId = path.substring(1);
      const sectionElement = document.getElementById(sectionId);
      
      if (sectionElement) {
        // Calcular posición considerando el header fijo
        const headerHeight = 80; // Altura aproximada del header
        const elementPosition = sectionElement.offsetTop - headerHeight;
        
        window.scrollTo({ 
          top: elementPosition,
          behavior: 'smooth'
        });
      }
      setMobileMenuOpen(false);
      return;
    }
    
    // Si es una ruta normal, navegar normalmente
    window.scrollTo({ top: 0, behavior: "smooth" });
    window.location.href = path;
  };

  const handleMenuClick = (path: string, hasSubItems?: boolean) => {
    if (!hasSubItems) {
      handleNav(path);
    }
  };

  return (
    <>
      {/* Menú Desktop - AHORA ES FIXED */}
      <header
        className="hidden md:flex fixed top-0 left-0 right-0 shadow-lg p-4 justify-between items-center z-50 border-b border-[#373C84]/30"
        style={{ 
          backgroundColor: "#0f0f23",
          backgroundImage: "linear-gradient(135deg, #0f0f23 0%, #1a1a3d 100%)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)"
        }}
      >
        {/* Logo Mejorado */}
        <div className="flex items-center space-x-3">
          <Link href="/">
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="relative">
                <img 
                  src="/logo.png" 
                  alt="Logo Criptoconferencia" 
                  className="w-25 h-14 transition-all duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_15px_rgba(23,83,226,0.4)]" 
                />
                <div className="absolute inset-0 rounded-full bg-[#1753e2] opacity-0 group-hover:opacity-10 blur-sm transition-opacity duration-300"></div>
              </div>
            </div>
          </Link>
        </div>

        {/* Menú Principal Mejorado */}
        <nav className="flex justify-center items-center space-x-1 relative">
          {menuItems.map(({ label, path, icon, subItems }, idx) => (
            <div 
              key={idx} 
              className="relative group"
              onMouseEnter={() => setHoveredItem(label)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Botón principal */}
              <button
                onClick={() => handleMenuClick(path, !!subItems)}
                className={`relative flex items-center space-x-2 font-medium px-4 py-2 rounded-xl transition-all duration-300 text-sm ${
                  location === path 
                    ? "text-white bg-[#1753e2]/20 border border-[#1753e2]/40" 
                    : "text-[#CCCCFF] hover:text-white hover:bg-white/5"
                }`}
              >
                <i className={`${icon} text-sm ${location === path ? 'text-[#1753e2]' : ''}`}></i>
                <span>{label}</span>
                {subItems && (
                  <i className={`bx bx-chevron-down text-xs transition-transform duration-300 ${
                    hoveredItem === label ? 'rotate-180' : ''
                  }`}></i>
                )}
              </button>

              {/* Línea inferior activa */}
              {location === path && (
                <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-6 h-0.5 bg-gradient-to-r from-[#1753e2] to-[#6769ac] rounded-full"></div>
              )}

              {/* Submenú Mejorado */}
              {subItems && (
                <div className="absolute left-0 mt-2 w-48 bg-[#141427] border border-[#1753e2]/30 shadow-2xl rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-300 z-40 transform group-hover:translate-y-0 translate-y-1">
                  <div className="p-2">
                    <div className="text-[#1753e2] text-xs font-semibold px-3 py-2 border-b border-[#373C84]/30 mb-1">
                      EVENTOS
                    </div>
                    <ul className="space-y-1">
                      {subItems.map((sub, subIdx) => (
                        <li key={subIdx}>
                          <button
                            onClick={() => handleNav(sub.path)}
                            className="w-full text-left px-3 py-2 hover:bg-[#1753e2]/10 hover:text-white rounded-lg transition-all duration-200 flex items-center space-x-2 text-[#CCCCFF] text-xs"
                          >
                            <i className={`${sub.icon} text-sm text-[#6769ac]`}></i>
                            <span>{sub.label}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Botón de registro mejorado */}
        <div className="flex items-center">
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSfDMhhBi1fHM8XT7DG-goqJa66O2RTNupIKHvvVrFvx5-_Yxw/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg font-semibold bg-gradient-to-r from-[#1753e2] to-[#6769ac] text-white hover:from-[#1e62ff] hover:to-[#7879d4] transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 text-xs flex items-center space-x-2"
          >
            <i className="bx bx-rocket text-sm"></i>
            <span>Regístrate ahora</span>
          </a>
        </div>
      </header>

      {/* Espacio para el header fijo en desktop */}
      <div className="hidden md:block h-20"></div>

      {/* Menú Móvil Mejorado */}
      <nav
        className="fixed bottom-4 left-1/2 transform -translate-x-1/2 w-[calc(100%-2rem)] max-w-md bg-[#141427]/95 backdrop-blur-xl border border-[#1753e2]/20 rounded-2xl shadow-2xl flex justify-between items-center p-2 md:hidden z-50"
        style={{ 
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)'
        }}
      >
        {menuItems.map(({ label, path, icon, subItems }, idx) => {
          const isActive = location === path;
          
          return subItems ? (
            <button
              key={idx}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex flex-col items-center relative flex-1 min-w-0 px-1 py-2 transition-all duration-200 active:scale-95"
            >
              <div className={`absolute -top-1 w-1.5 h-1.5 bg-[#1753e2] rounded-full transition-all duration-300 ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
              }`}></div>
              
              <div className={`relative p-2 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-gradient-to-br from-[#1753e2] to-[#6769ac] transform -translate-y-0.5 shadow-lg' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}>
                <i
                  className={`${icon} text-lg transition-all duration-300 ${
                    isActive 
                      ? 'text-white scale-110' 
                      : 'text-[#CCCCFF]'
                  }`}
                ></i>
              </div>
              
              <span className={`text-[10px] font-medium mt-1 transition-all duration-300 ${
                isActive ? 'text-white font-semibold' : 'text-[#CCCCFF]'
              }`}>
                {label}
              </span>
            </button>
          ) : (
            <button
              key={idx}
              onClick={() => handleMenuClick(path)}
              className="flex flex-col items-center relative flex-1 min-w-0 px-1 py-2 transition-all duration-200 active:scale-95"
            >
              <div className={`absolute -top-1 w-1.5 h-1.5 bg-[#1753e2] rounded-full transition-all duration-300 ${
                isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
              }`}></div>
              
              <div className={`relative p-2 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-gradient-to-br from-[#1753e2] to-[#6769ac] transform -translate-y-0.5 shadow-lg' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}>
                <i
                  className={`${icon} text-lg transition-all duration-300 ${
                    isActive 
                      ? 'text-white scale-110' 
                      : 'text-[#CCCCFF]'
                  }`}
                ></i>
              </div>
              
              <span className={`text-[10px] font-medium mt-1 transition-all duration-300 ${
                isActive ? 'text-white font-semibold' : 'text-[#CCCCFF]'
              }`}>
                {label}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Drawer Submenú Móvil Mejorado */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/60 z-40 flex justify-end md:hidden">
          <div 
            className="w-72 bg-gradient-to-b from-[#141427] to-[#1a1a3d] h-full p-6 overflow-y-auto border-l border-[#1753e2]/30 shadow-2xl"
            style={{
              backdropFilter: 'blur(20px)',
              WebkitBackdropFilter: 'blur(20px)'
            }}
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-[#1753e2] font-bold text-lg">Eventos</h3>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
              >
                <i className="bx bx-x text-white text-xl"></i>
              </button>
            </div>

            <ul className="space-y-2">
              {menuItems
                .find((item) => item.subItems)?.subItems?.map((sub, idx) => (
                  <li key={idx}>
                    <button
                      onClick={() => {
                        handleNav(sub.path);
                        setMobileMenuOpen(false);
                      }}
                      className="flex items-center space-x-3 text-[#CCCCFF] px-4 py-4 rounded-xl hover:bg-[#1753e2]/10 hover:text-white transition-all duration-200 w-full text-left border border-transparent hover:border-[#1753e2]/20"
                    >
                      <i className={`${sub.icon} text-xl text-[#6769ac]`}></i>
                      <span className="text-base font-medium">{sub.label}</span>
                    </button>
                  </li>
                ))}
            </ul>

            <div className="mt-8 pt-6 border-t border-[#373C84]/30">
              <div className="text-center text-[#CCCCFF] text-xs">
                Criptoconferencia 2024
              </div>
            </div>
          </div>
          <div
            className="flex-1"
            onClick={() => setMobileMenuOpen(false)}
          ></div>
        </div>
      )}
    </>
  );
};

export default Header;