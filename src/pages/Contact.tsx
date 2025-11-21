const Contact = () => {
  return (
    <div className="min-h-screen relative text-white flex flex-col">
      {/* Fondo con degradado e imagen */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('/fondo/ucb.png')] bg-cover bg-center brightness-75"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0b0f33]/90 to-[#121744]/95"></div>
      </div>

      {/* Contenido */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 py-16 flex flex-col gap-20">
        {/* Portada con título destacado */}
        <div className="text-center space-y-6">
          <h1 className="text-4xl md:text-6xl font-extrabold text-[#e1f529] drop-shadow-lg">
            Universidad Católica Boliviana
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            La sede del{" "}
            <span className="font-bold text-[#e1f529]">
              NASA Space Apps Challenge{" "}
            </span>
            en Santa Cruz será la{" "}
            <span className="font-semibold">
              Universidad Católica Boliviana
            </span>
            , reconocida por su excelencia académica, innovación y compromiso
            con la comunidad.
          </p>
        </div>

        {/* Información principal */}
        <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-[#e1f529] grid md:grid-cols-2 bg-[#121744]/90">
          {/* Imagen */}
          <div className="h-64 md:h-auto">
            <img
              src="/fondo/ucb.png"
              alt="Universidad Católica Boliviana"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Detalles */}
          <div className="p-8 flex flex-col gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-[#e1f529] flex items-center gap-2">
              <i className="bx bx-info-circle"></i> Información de Contacto
            </h2>

            <p className="text-white/90">
              Dirección y datos clave para llegar a la universidad.
            </p>

            <div className="space-y-3 text-[#cbd5e1]">
              <p className="flex items-center gap-2">
                <i className="bx bx-location-plus text-[#e1f529]"></i>
                Km. 9 carretera al Norte, Av. Milton Parra.
              </p>
              <p className="flex items-center gap-2">
                <i className="bx bx-bus text-[#e1f529]"></i>
                Micros disponibles:{" "}
                <span className="font-semibold">113, 71, 22</span>
              </p>
            </div>

            {/* Redes Sociales */}
            <div className="mt-6">
              <h3 className="text-xl font-semibold text-[#e1f529] mb-3 flex items-center gap-2">
                <i className="bx bx-share-alt"></i> Redes Sociales
              </h3>
              <div className="flex gap-4 text-2xl text-white">
                <a
                  href="https://www.instagram.com/ucbsantacruz/"
                  target="_blank"
                  className="hover:text-[#e1f529] transition"
                >
                  <i className="bx bxl-instagram"></i>
                </a>
                <a
                  href="https://www.facebook.com/ucbscz"
                  target="_blank"
                  className="hover:text-[#e1f529] transition"
                >
                  <i className="bx bxl-facebook"></i>
                </a>
                <a
                  href="https://www.tiktok.com/@ucbscz"
                  target="_blank"
                  className="hover:text-[#e1f529] transition"
                >
                  <i className="bx bxl-tiktok"></i>
                </a>
                <a
                  href="https://twitter.com/UCatolicaSC"
                  target="_blank"
                  className="hover:text-[#e1f529] transition"
                >
                  <i className="bx bxl-twitter"></i>
                </a>
                <a
                  href="https://www.youtube.com/embed/gotcxJbXsdA?list=PLdXx1zvnk3-W1Ne1N5uvaByGdK7wV6xoc"
                  target="_blank"
                  className="hover:text-[#e1f529] transition"
                >
                  <i className="bx bxl-youtube"></i>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Panel inferior: Mapa + Formulario */}
        <div className="grid md:grid-cols-2 gap-10 items-stretch">
          {/* Mapa */}
          <div className="rounded-3xl shadow-2xl border-2 border-[#e1f529] overflow-hidden bg-[#121744]/90 flex flex-col">
            {/* Título */}
            <h2 className="text-xl font-semibold text-[#e1f529] p-4 flex items-center gap-2 bg-[#0b0f33]/80">
              <i className="bx bx-map"></i> Ubicación
            </h2>

            {/* Google Maps */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3801.338853294624!2d-63.1821!3d-17.7831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x93f1e8d5c8a4f3%3A0x8f4df6f3e7!2sUniversidad%20Cat%C3%B3lica%20Boliviana%20San%20Pablo%20-%20Santa%20Cruz!5e0!3m2!1ses!2sbo!4v1695738123456"
              className="w-full flex-1 min-h-[300px] rounded-lg border-0 shadow-md"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* Info + link */}
            <div className="p-4 text-[#cbd5e1] text-sm bg-[#0b0f33]/80 space-y-2">
              <p className="flex items-center gap-2">
                <i className="bx bx-location-plus text-[#e1f529]"></i> Km. 9
                carretera al Norte, Av. Milton Parra.
              </p>
              <p className="flex items-center gap-2">
                <i className="bx bx-bus text-[#e1f529]"></i> Micros:{" "}
                <span className="font-semibold">113, 71, 22</span>
              </p>
              <a
                href="https://maps.app.goo.gl/1DU1qWpibSvGvW9P6"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#e1f529] font-medium hover:underline mt-2"
              >
                <i className="bx bx-navigation"></i> Ver en Google Maps
              </a>
            </div>
          </div>

          {/* Formulario */}
          <div className="bg-[#121744]/90 rounded-3xl shadow-2xl border-2 border-[#e1f529] p-6 flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-[#e1f529] flex items-center gap-2">
              <i className="bx bx-envelope"></i> Contáctanos
            </h2>
            <form
              className="flex flex-col gap-4"
              onSubmit={(e) => {
                e.preventDefault();
                const nombre = (e.currentTarget[0] as HTMLInputElement).value;
                const correo = (e.currentTarget[1] as HTMLInputElement).value;
                const mensaje = (e.currentTarget[2] as HTMLTextAreaElement)
                  .value;

                const texto = `Hola, soy ${nombre}. Mi correo es ${correo}. Quiero consultar: ${mensaje}`;
                const url = `https://wa.me/59178718836?text=${encodeURIComponent(texto)}`;
                window.open(url, "_blank");
              }}
            >
              <input
                type="text"
                placeholder="Nombre"
                className="p-3 rounded-lg border border-[#e1f529] bg-[#0b0f33]/80 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e1f529]"
              />
              <input
                type="text"
                placeholder="Correo o Nombre"
                className="p-3 rounded-lg border border-[#e1f529] bg-[#0b0f33]/80 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e1f529]"
              />
              <textarea
                placeholder="Mensaje"
                rows={4}
                className="p-3 rounded-lg border border-[#e1f529] bg-[#0b0f33]/80 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e1f529]"
              ></textarea>
              <button
                type="submit"
                className="bg-gradient-to-r from-[#e1f529] to-[#d4e22d] text-[#0b0f33] font-bold py-3 rounded-full shadow-lg "
              >
                Enviar por WhatsApp
              </button>
            </form>

            {/* Redes sociales */}
            {/* <div className="mt-4 text-[#cbd5e1] space-y-2 text-sm">
      <p><i className="bx bx-envelope text-[#e1f529]"></i> contacto@spaceapps.org</p>
      <p><i className="bx bxl-twitter text-[#e1f529]"></i> @spaceapps</p>
      <p><i className="bx bxl-facebook-square text-[#e1f529]"></i> Space Apps</p>
      <p><i className="bx bxl-instagram text-[#e1f529]"></i> @spaceapps</p>
    </div> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
