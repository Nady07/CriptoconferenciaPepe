import { useState, useEffect } from "react";

interface Product {
  id: number;
  name: string;
  description: string;
  longDescription?: string;
  price: number;
  images: string[];
  options?: string[];
}

interface CartItem {
  product: Product;
  option?: string;
  quantity: number;
}

interface CustomerData {
  name: string;
  phone: string;
}
const products: Product[] = [
  //   {
  //   id: 6,
  //   name: "PAQUETE RACIÓN",
  //   description: "Alimentación",
  //   longDescription: "Materiales para la hackathon , Certificación, Alimentación durante todo el evento, Credencial",
  //   price: 30,
  //   images: [
  //      "../merch/racion.png",
  //   ]
  // },
  //     {
  //   id: 7,
  //   name: "PAQUETE SEDNA",
  //   description: "Alimentación",
  //   longDescription: "Materiales para la hackathon , Certificación, Alimentación durante todo el evento, Credencial, stikers,Polera del evento , Llavero",
  //   price: 90,
  //   images: [
  //      "../merch/sedna.png",
  //   ]
  // },
  //     {
  //   id: 8,
  //   name: "PAQUETE PARSEC",
  //   description: "Alimentación",
  //   longDescription: "Materiales para la hackathon , Certificación, Alimentación durante todo el evento, Credencial, stikers,Polera del evento , Llavero, taza",
  //   price: 120,
  //   images: [
  //      "../merch/parsec.png",
  //   ]
  // },
  //       {
  //   id:9,
  //   name: "PAQUETE CENTAURI",
  //   description: "Alimentación",
  //   longDescription: "Materiales para la hackathon , Certificación, Alimentación durante todo el evento, Credencial, stikers,Polera del evento , Llavero, taza , tomatodo",
  //   price: 160,
  //   images: [
  //      "../merch/centauri.png",
  //   ]
  // },

  {
    id: 1,
    name: "Polera Space Edition",
    description: "Polera de algodón edición especial",
    longDescription:
      "Polera de algodón 100% con diseño exclusivo. Disponible en tallas S, M, L y XXL. Corte unisex y estampado de larga duración.",
    price: 60,
    // stock: {
    //   "Talla S": 7,
    //   "Talla M": 23,
    //   "Talla L": 3,
    //   "Talla XXL": 1,
    // },
    images: [
      "../merch/Polera_frente_Blanco.jpg",
      "../merch/Polera_atras_Blanco.jpg",
    ],
    options: ["Talla S", "Talla M", "Talla L", "Talla XXL"],
  },
  // {
  //   id: 2,
  //   name: "Llaveros Espaciales",
  //   description: "Llaveros de colección",
  //   longDescription: "Llavero de lata y llavero de soga, resistentes y con diseño único inspirado en la exploración espacial.",
  //   price: 10, // precio base
  //   // stock: {
  //   //   "Llavero de lata": 0,
  //   //   "Llavero de soga": 5,
  //   // },
  //   images: [
  //     "https://images-na.ssl-images-amazon.com/images/I/81u1yGqg9wL._AC_UL600_SR600,600_.jpg",
  //   ],
  //   options: ["Llavero de lata", "Llavero de soga"],
  // },
  {
    id: 3,
    name: "Gorra Space Crew",
    description: "Gorra edición limitada",
    longDescription:
      "Gorra ajustable con diseño bordado Space Crew. Material resistente, ideal para uso diario.",
    price: 40,
    // stock: {
    //   "Única": 1,
    // },
    images: ["../merch/Gorra.jpg"],
  },
  {
    id: 4,
    name: "Tazas Space Apps",
    description: "Tazas de colección 2023 y 2025",
    longDescription:
      "Tazas de cerámica de 350ml, resistentes al microondas y lavavajillas. Diseños exclusivos de Space Apps Challenge.",
    price: 35,
    // stock: {
    //   "Taza 2023": 1,
    //   "Taza 2025": 0,
    // },
    images: ["../merch/Taza.jpg"],
    options: ["Taza 2023", "Taza 2025"],
  },
  {
    id: 5,
    name: "Stickers Espaciales",
    description: "Pack de stickers",
    longDescription:
      "Stickers de vinilo resistentes al agua y de larga duración. Incluye opción de pack de 3 o unidad individual.",
    price: 3, // precio base
    // stock: {
    //   "Pack de 3": 500,
    //   "Sticker individual": 100,
    // },
    images: ["../merch/stickers.jpg"],
    options: ["Pack de 3", "Sticker individual"],
  },
];

const ProductCard = ({
  product,
  onAddToCart,
}: {
  product: Product;
  onAddToCart: (product: Product, option?: string) => void;
}) => {
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedOption, setSelectedOption] = useState(
    product.options ? product.options[0] : undefined,
  );
  const [showFullDescription, setShowFullDescription] = useState(false);

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % product.images.length);
  };
  const prevImage = () => {
    setCurrentImage(
      (prev) => (prev - 1 + product.images.length) % product.images.length,
    );
  };

  return (
    <div className="bg-[#0B0F33] rounded-xl shadow-lg p-6 flex flex-col items-center border-2 border-[#1E2148] hover:border-[#e1f529] transition-all duration-300 max-w-xs mx-auto relative group overflow-hidden">
      {/* Decoración espacial SVG */}
      <svg
        className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-10 group-hover:opacity-20 transition-opacity duration-500"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <pattern
          id="stars"
          x="0"
          y="0"
          width="1"
          height="1"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="1" cy="1" r="0.5" fill="#e1f529" opacity="0.8" />
          <circle cx="15" cy="15" r="0.8" fill="#e1f529" opacity="0.5" />
          <circle cx="30" cy="5" r="0.3" fill="#e1f529" opacity="0.9" />
          <circle cx="25" cy="35" r="0.7" fill="#e1f529" opacity="0.6" />
          <circle cx="10" cy="25" r="0.4" fill="#e1f529" opacity="0.7" />
        </pattern>
        <rect x="0" y="0" width="100" height="100" fill="url(#stars)" />
      </svg>

      {/* Precio arriba */}
      <div className="absolute top-2 left-2 bg-[#e1f529] text-black text-sm font-bold px-3 py-1 rounded-full z-20">
        Bs {product.price.toFixed(2)}
      </div>

      <div className="relative w-56 h-56 z-10">
        <img
          src={product.images[currentImage]}
          alt={`${product.name} imagen`}
          className="w-full h-full object-contain rounded-md select-none transition-transform duration-500 group-hover:scale-105"
          draggable={false}
        />

        {product.images.length > 1 && (
          <>
            <button
              aria-label="Imagen anterior"
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-[#121744] text-[#e1f529] rounded-full p-2 hover:bg-[#2f3a71] focus:outline-none focus:ring-2 focus:ring-[#e1f529] transition-all duration-200 shadow-lg"
              type="button"
            >
              <i className="bx bx-chevron-left text-xl" />
            </button>
            <button
              aria-label="Imagen siguiente"
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-[#121744] text-[#e1f529] rounded-full p-2 hover:bg-[#2f3a71] focus:outline-none focus:ring-2 focus:ring-[#e1f529] transition-all duration-200 shadow-lg"
              type="button"
            >
              <i className="bx bx-chevron-right text-xl" />
            </button>
          </>
        )}
      </div>

      <h3
        className="mt-4 text-2xl font-bold text-white text-center truncate w-full"
        title={product.name}
      >
        {product.name}
      </h3>

      <div className="mt-2 text-[#a3b1c6] text-center text-sm min-h-[3rem] w-full">
        {showFullDescription && product.longDescription ? (
          <>
            <p className="text-justify">{product.longDescription}</p>
            <button
              onClick={() => setShowFullDescription(false)}
              className="text-[#e1f529] text-xs mt-1 hover:underline focus:outline-none"
            >
              Mostrar menos
            </button>
          </>
        ) : (
          <>
            <p className="line-clamp-2">{product.description}</p>
            {product.longDescription && (
              <button
                onClick={() => setShowFullDescription(true)}
                className="text-[#e1f529] text-xs mt-1 hover:underline focus:outline-none"
              >
                Leer más
              </button>
            )}
          </>
        )}
      </div>

      {product.options && (
        <div className="mt-3 w-full relative">
          <svg
            className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none"
            width="12"
            height="8"
            viewBox="0 0 12 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M1 1L6 6L11 1"
              stroke="#e1f529"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <select
            className="mt-1 border border-[#1E2148] rounded-lg px-4 py-2 w-full text-white bg-[#121744] focus:outline-none focus:ring-2 focus:ring-[#e1f529] transition-all appearance-none pr-8 cursor-pointer"
            value={selectedOption}
            onChange={(e) => setSelectedOption(e.target.value)}
            aria-label={`Selecciona opción para ${product.name}`}
          >
            {product.options.map((opt: string) => (
              <option key={opt} value={opt} className="bg-[#0B0F33] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      )}

      <button
        onClick={() => onAddToCart(product, selectedOption)}
        className="mt-5 w-full bg-gradient-to-r from-[#e1f529] to-[#c4d822] text-black font-bold rounded-lg px-6 py-3 shadow-lg hover:shadow-[0_0_15px_rgba(225,245,41,0.5)] transition-all hover:brightness-110 active:scale-95 focus:outline-none focus:ring-4 focus:ring-[#d1e324]/50 group-hover:animate-pulse"
        aria-label={`Añadir ${product.name} al carrito`}
        type="button"
      >
        <span className="flex items-center justify-center">
          <i className="bx bx-cart-alt text-xl mr-2" />
          Añadir al carrito
        </span>
      </button>
    </div>
  );
};

const CustomerForm = ({
  onSubmit,
  onCancel,
}: {
  onSubmit: (data: CustomerData) => void;
  onCancel: () => void;
}) => {
  const [formData, setFormData] = useState<CustomerData>({
    name: "",
    phone: "",
  });

  const [errors, setErrors] = useState<Partial<CustomerData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<CustomerData> = {};

    if (!formData.name.trim()) newErrors.name = "Nombre es requerido";
    if (!formData.phone.trim()) newErrors.phone = "Teléfono es requerido";
    else if (!/^[0-9]{7,15}$/.test(formData.phone))
      newErrors.phone = "Teléfono inválido";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#121744] rounded-xl p-6 max-w-md w-full border-2 border-[#e1f529] relative">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-[#a3b1c6] hover:text-[#e1f529]"
          aria-label="Cerrar formulario"
        >
          <i className="bx bx-x text-2xl" />
        </button>

        <h3 className="text-2xl font-bold text-[#e1f529] mb-4">
          Datos del Cliente
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="name"
              className="block text-sm font-medium text-[#a3b1c6] mb-1"
            >
              Nombre Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={`w-full bg-[#0B0F33] border ${errors.name ? "border-red-500" : "border-[#1E2148]"} rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#e1f529]`}
              placeholder="Ej: Juan Pérez"
            />
            {errors.name && (
              <p className="mt-1 text-sm text-red-500">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="phone"
              className="block text-sm font-medium text-[#a3b1c6] mb-1"
            >
              Teléfono/Celular *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              className={`w-full bg-[#0B0F33] border ${errors.phone ? "border-red-500" : "border-[#1E2148]"} rounded-lg px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-[#e1f529]`}
              placeholder="Ej: 71234567"
            />
            {errors.phone && (
              <p className="mt-1 text-sm text-red-500">{errors.phone}</p>
            )}
          </div>

          <div className="flex justify-end space-x-3 pt-2">
            <button
              type="button"
              onClick={onCancel}
              className="px-4 py-2 border border-[#1E2148] text-[#a3b1c6] rounded-lg hover:bg-[#0B0F33] transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-[#e1f529] text-black font-bold rounded-lg hover:brightness-110 transition-colors"
            >
              Confirmar Datos
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const OrderConfirmation = ({
  customerData,
  cart,
  total,
  onClose,
  onConfirm,
}: {
  customerData: CustomerData;
  cart: CartItem[];
  total: number;
  onClose: () => void;
  onConfirm: () => void;
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-[#121744] rounded-xl p-6 max-w-md w-full border-2 border-[#e1f529] relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#a3b1c6] hover:text-[#e1f529]"
          aria-label="Cerrar confirmación"
        >
          <i className="bx bx-x text-2xl" />
        </button>

        <div className="text-center mb-6">
          <i className="bx bx-check-circle text-6xl text-[#e1f529] mb-4" />
          <h3 className="text-2xl font-bold text-white mb-2">
            ¡Confirmar Pedido!
          </h3>
          <p className="text-[#a3b1c6]">
            Revisa que tus datos sean correctos antes de continuar
          </p>
        </div>

        <div className="bg-[#0B0F33] rounded-lg p-4 mb-6">
          <h4 className="font-bold text-[#e1f529] mb-2">Datos del Cliente:</h4>
          <p className="text-white">
            <span className="text-[#a3b1c6]">Nombre:</span> {customerData.name}
          </p>
          <p className="text-white">
            <span className="text-[#a3b1c6]">Teléfono:</span>{" "}
            {customerData.phone}
          </p>
        </div>

        <div className="bg-[#0B0F33] rounded-lg p-4 mb-6">
          <h4 className="font-bold text-[#e1f529] mb-2">Resumen del Pedido:</h4>
          <ul className="space-y-2 max-h-40 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-[#e1f529]/50 scrollbar-track-transparent">
            {cart.map((item, index) => (
              <li key={index} className="flex justify-between">
                <span className="text-white">
                  {item.product.name} {item.option && `(${item.option})`} ×{" "}
                  {item.quantity}
                </span>
                <span className="text-[#e1f529]">
                  {(item.product.price * item.quantity).toFixed(2)} Bs
                </span>
              </li>
            ))}
          </ul>
          <div className="border-t border-[#1E2148] pt-2 mt-2">
            <p className="flex justify-between font-bold text-white">
              <span>Total:</span>
              <span className="text-[#e1f529]">{total.toFixed(2)} Bs</span>
            </p>
          </div>
        </div>

        <div className="flex justify-center mt-6 text-center">
          <button
            onClick={onConfirm}
            className="relative inline-flex items-center px-6 py-3 bg-[#e1f529] text-black font-bold rounded-lg transition-all duration-300 hover:brightness-110 group"
          >
            <span className="flex items-center space-x-2 group-[.loading]:opacity-0 transition-opacity duration-200">
              <i className="bx bxl-whatsapp text-xl" />
              <span>Completar por WhatsApp</span>
            </span>

            {/* Spinner animado en estado loading (simulado solo visual) */}
            <span className="absolute inset-0 flex items-center justify-center opacity-0 group-[.loading]:opacity-100 transition-opacity duration-200">
              <svg
                className="animate-spin h-5 w-5 text-black"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4l3-3-3-3v4a8 8 0 100 16 8 8 0 01-8-8z"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

const ShopPage = () => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    // Cargar carrito desde localStorage al inicializar
    if (typeof window !== "undefined") {
      const savedCart = localStorage.getItem("nasaSpaceAppsCart");
      return savedCart ? JSON.parse(savedCart) : [];
    }
    return [];
  });

  const [showCustomerForm, setShowCustomerForm] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [customerData, setCustomerData] = useState<CustomerData>({
    name: "",
    phone: "",
  });

  // Persistir carrito en localStorage cuando cambia
  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem("nasaSpaceAppsCart", JSON.stringify(cart));
    }
  }, [cart]);

  const addToCart = (product: Product, option?: string) => {
    setCart((currentCart) => {
      const index = currentCart.findIndex(
        (item) => item.product.id === product.id && item.option === option,
      );
      if (index >= 0) {
        const updated = [...currentCart];
        updated[index].quantity += 1;
        return updated;
      }
      return [...currentCart, { product, option, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: number, option?: string) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.product.id === productId && item.option === option
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleCustomerSubmit = (data: CustomerData) => {
    setCustomerData(data);
    setShowCustomerForm(false);
    setShowConfirmation(true);
  };

  const handleFinalConfirmation = () => {
    const message = `¡Hola! Quiero hacer mi pedido de NASA Space Apps 2025:\n\n${cart
      .map(
        (item) =>
          `➤ ${item.product.name}${item.option ? ` (${item.option})` : ""} - ${item.quantity} unidad(es) - ${(item.product.price * item.quantity).toFixed(2)} Bs`,
      )
      .join(
        "\n",
      )}\n\n*Total a pagar: ${total.toFixed(2)} Bs*\n\nMis datos:\n- Nombre: ${customerData.name}\n- \n- Teléfono: ${customerData.phone}\n- \n\n¡Gracias!`;

    window.open(
      `https://wa.me/59178718836?text=${encodeURIComponent(message)}`,
      "_blank",
    );
    setShowConfirmation(false);
    setCart([]);
  };

  const total = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  return (
    <main className="min-h-screen bg-[#0B0F33] p-4 md:p-10 mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12 text-white relative overflow-hidden">
      {/* Fondo espacial decorativo */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-[#e1f529] opacity-20 animate-float"
            style={{
              width: `${Math.random() * 5 + 1}px`,
              height: `${Math.random() * 5 + 1}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 50 + 30}s`,
              animationDelay: `${Math.random() * 10}s`,
            }}
          />
        ))}
      </div>

      {/* Productos */}
      <section className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 px-4 md:px-0 relative z-10">
        <div className="col-span-full mb-6 relative">
          <h1 className="text-3xl md:text-4xl font-extrabold text-[#e1f529] text-center md:text-left">
            <span className="inline-block bg-clip-text text-transparent bg-gradient-to-r from-[#e1f529] to-[#8a9c1a]">
              NASA Space Apps 2025
            </span>
            <br className="md:hidden" />
            <span className="text-white"> Tienda Oficial</span>
          </h1>

          <div className="mt-4 flex justify-center md:justify-start">
            <div className="w-12 h-1 bg-[#e1f529] rounded-full"></div>
            <div className="w-12 h-1 bg-[#e1f529] rounded-full mx-2"></div>
            <div className="w-12 h-1 bg-[#e1f529] rounded-full"></div>
          </div>

          <p className="mt-6 text-[#a3b1c6] text-center md:text-left max-w-2xl leading-relaxed">
            ¡Explora Space Apps 2025! Productos exclusivos, entrega oficial el 4
            y 5 de octubre.
          </p>
        </div>

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={addToCart}
          />
        ))}
      </section>

      {/* Carrito */}
      <aside
        className="bg-[#121744] rounded-xl shadow-xl p-2 top-1 h-[calc(100vh-10px)] overflow-y-auto border-2 border-[#1E2148] max-w-sm w-full mx-auto relative z-1"
        aria-label="Carrito de compras"
      >
        <div className="absolute -top-4 -right-4 w-16 h-16 rounded-full bg-[#e1f529] flex items-center justify-center text-black font-bold text-xl shadow-lg">
          {cart.reduce((sum, item) => sum + item.quantity, 0)}
        </div>

        <h2 className="text-2xl md:text-2xl font-extrabold mb-6 text-[#e1f529] tracking-wide flex items-center space-x-1">
          <i
            className="bx bx-cart-alt text-[#e1f529] text-3xl md:text-4xl"
            aria-hidden="true"
          ></i>
          <span>Tu Carrito Espacial</span>
        </h2>

        {cart.length === 0 ? (
          <div className="text-center mt-10">
            <i className="bx bx-planet text-[#a3b1c6] text-6xl mb-4 opacity-50"></i>
            <p className="text-[#a3b1c6] italic">
              Tu carrito está vacío. Explora nuestros productos espaciales.
            </p>
          </div>
        ) : (
          <>
            <ul className="space-y-3 overflow-visible">
              {cart.map(({ product, option, quantity }, idx) => (
                <li
                  key={idx}
                  className="flex justify-between items-center border-b border-[#1E2148] pb-3 last:border-0 group"
                >
                  <div className="flex items-center justify-between bg-[#08103F] p-2 md:p-2 rounded-xl shadow-md">
                    <div className="flex items-center space-x-2">
                      {/* Imagen del producto con fondo oscuro elegante */}
                      <div className="w-20 h-20 bg-[#0B133E] flex items-center justify-center shadow-inner">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-10 h-10 object-contain rounded-full"
                        />
                      </div>

                      {/* Info del producto */}
                      <div>
                        <p className="font-semibold text-white text-sm md:text-base">
                          {product.name}
                          {option && (
                            <span className="text-[#9ca3af] font-normal text-xs block md:inline md:ml-2">
                              ({option})
                            </span>
                          )}
                        </p>
                        <p className="text-[#a3b1c6] text-xs mt-1">
                          {quantity} × {product.price.toFixed(2)} Bs
                        </p>
                      </div>
                    </div>

                    {/* Precio total y botón eliminar */}
                    <div className="flex items-center space-x-2">
                      <p className="font-bold text-[#e1f529] text-sm md:text-base min-w-[60px] md:min-w-[70px] text-right">
                        {(product.price * quantity).toFixed(2)} Bs
                      </p>

                      <button
                        onClick={() => removeFromCart(product.id, option)}
                        className="text-red-400 hover:text-red-500 focus:outline-none focus:ring-2 focus:ring-red-500 rounded p-1 transition-all"
                        aria-label={`Eliminar uno de ${product.name} ${option ?? ""}`}
                        title="Eliminar uno"
                      >
                        <i
                          className="bx bx-trash text-xl"
                          aria-hidden="true"
                        ></i>
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-[#1E2148] pt-1">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-[#a3b1c6]">Subtotal:</span>
                <span className="text-white font-semibold">
                  {total.toFixed(2)} Bs
                </span>
              </div>
              <div className="flex justify-between items-center mt-4 pt-2 border-t border-[#1E2148]">
                <span className="text-lg font-extrabold text-white">
                  Total:
                </span>
                <span className="text-xl font-extrabold text-[#e1f529]">
                  {total.toFixed(2)} Bs
                </span>
              </div>
            </div>

            <button
              onClick={() => setShowCustomerForm(true)}
              className="mt-6 block w-full bg-gradient-to-r from-[#e1f529] to-[#c4d822] text-black font-bold py-3 rounded-lg text-center shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 hover:brightness-110"
              aria-label="Finalizar compra"
            >
              <i className="bx bx-credit-card text-xl" />
              <span>Finalizar Compra</span>
            </button>

            <div className="mt-4 flex justify-center">
              <button
                onClick={() => setCart([])}
                className="inline-flex items-center space-x-2 text-sm font-medium text-[#a3b1c6] hover:text-[#e1f529] hover:underline transition-colors duration-200 focus:outline-none"
              >
                <i className="bx bx-trash text-base" />
                <span>Vaciar carrito</span>
              </button>
            </div>
          </>
        )}
      </aside>

      {/* Formulario de datos del cliente */}
      {showCustomerForm && (
        <CustomerForm
          onSubmit={handleCustomerSubmit}
          onCancel={() => setShowCustomerForm(false)}
        />
      )}

      {/* Confirmación de pedido */}
      {showConfirmation && (
        <OrderConfirmation
          customerData={customerData}
          cart={cart}
          total={total}
          onClose={() => {
            setShowConfirmation(false);
            setShowCustomerForm(true);
          }}
          onConfirm={handleFinalConfirmation}
        />
      )}
    </main>
  );
};

export default ShopPage;
