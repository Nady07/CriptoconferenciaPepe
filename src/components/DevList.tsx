import { useState } from "react";
import { Dev } from "../types";
import DevCard from "./DevCard";
import devsData from "../data/devs.json";

const DevList = () => {
  // Estados para búsqueda y filtros
  const [searchQuery, setSearchQuery] = useState("");

  // Paginación
  const itemsPerPage = 4;
  const [currentPage, setCurrentPage] = useState(1);

  // Filtrado según búsqueda y filtros
  const filteredDevs = devsData.filter((dev) => {
    const matchesSearch =
      dev.nombre_completo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dev.sobre_ti.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesSearch;
  });

  // Cálculo paginación
  const indexOfLastDev = currentPage * itemsPerPage;
  const indexOfFirstDev = indexOfLastDev - itemsPerPage;
  const currentDevs = filteredDevs.slice(indexOfFirstDev, indexOfLastDev);
  const totalPages = Math.ceil(filteredDevs.length / itemsPerPage);

  const paginate = (pageNumber: number) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="max-w-7xl mx-auto px-1 py-1  text-white">
      {/* 🔍 Filtros y búsqueda */}
      <div className="mb-10 flex flex-col lg:flex-row justify-between items-center gap-6">
        {/* Input de búsqueda */}
        <div className="relative w-full lg:w-2/3">
          <i className="bx bx-search absolute left-4 top-1/2 -translate-y-1/2 text-[#e1f529] text-xl pointer-events-none"></i>
          <input
            type="text"
            placeholder="Buscar mentores por nombre o descripción..."
            aria-label="Buscar mentores"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-12 pr-4 py-3 w-full rounded-xl shadow-md bg-[#121744] text-white placeholder:text-[#a5a5a5] 
            focus:outline-none focus:ring-2 focus:ring-[#e1f529] transition duration-300"
          />
        </div>
      </div>

      {/* 👥 Lista de mentores */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {currentDevs.length ? (
          currentDevs.map((dev) => (
            <DevCard key={dev.id} dev={dev as unknown as Dev} />
          ))
        ) : (
          <p className="col-span-full text-center text-[#e1f529] font-semibold text-lg">
            ⚠️ No se encontraron mentores con esos criterios.
          </p>
        )}
      </div>

      {/* 📌 Paginación */}
      {totalPages > 1 && (
        <nav className="flex justify-center items-center mt-12 space-x-2 select-none">
          <button
            onClick={() => paginate(currentPage - 1)}
            disabled={currentPage === 1}
            aria-label="Página anterior"
            className="px-4 py-2 rounded-l-lg bg-[#e1f529] text-[#121744] font-semibold hover:bg-[#e1f529] 
            disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            ←
          </button>

          {[...Array(totalPages)].map((_, i) => {
            const pageNum = i + 1;
            const isActive = currentPage === pageNum;
            return (
              <button
                key={pageNum}
                onClick={() => paginate(pageNum)}
                aria-label={`Ir a página ${pageNum}`}
                className={`px-4 py-2 rounded-md font-semibold transition duration-300 ${
                  isActive
                    ? "bg-[#e1f529] text-[#121744] shadow-lg scale-105"
                    : "bg-[#121744] text-white hover:bg-[#222a55]"
                }`}
              >
                {pageNum}
              </button>
            );
          })}

          <button
            onClick={() => paginate(currentPage + 1)}
            disabled={currentPage === totalPages}
            aria-label="Página siguiente"
            className="px-4 py-2 rounded-r-lg bg-[#e1f529] text-[#121744] font-semibold hover:bg-[#e1f529] 
            disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            →
          </button>
        </nav>
      )}
    </div>
  );
};

export default DevList;
