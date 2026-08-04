import { useState, useEffect } from "react";
import { X, Tag, TrendingUp, TrendingDown, Users, Heart, LogIn, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router";
import { categories } from "./data";

export function SideDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [catsOpen, setCatsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) setCatsOpen(false);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function handleCategory(name: string) {
    onClose();
    if (name === "Tecnología") navigate("/categorias");
  }

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <nav className="flex-1 overflow-y-auto py-2">

          {/* DISABLED — descomentar para habilitar "Ingresar a mi cuenta"
          <div className="p-5 border-b border-gray-100">
            <button className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold text-sm py-3 px-4 rounded-xl transition-colors flex items-center justify-center gap-2">
              <LogIn className="w-4 h-4" />
              Ingresar a mi cuenta
            </button>
            <p className="mt-2.5 text-xs text-gray-400 leading-relaxed">
              Al iniciar sesión estás aceptando los{" "}
              <span className="text-violet-600 underline cursor-pointer">Términos y condiciones</span>
            </p>
          </div>
          */}

          {/* DISABLED — descomentar para habilitar "Armar lista de deseos"
          <button className="w-full flex items-center gap-3 px-5 py-3.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            <Heart className="w-4 h-4 text-gray-400 flex-shrink-0" />
            Armar lista de deseos
          </button>
          <div className="my-1 border-t border-gray-100" />
          */}

          {/* Buscar por categorías — expandible */}
          <button
            onClick={() => setCatsOpen((v) => !v)}
            className="w-full flex items-center justify-between gap-3 px-5 py-3.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Tag className="w-4 h-4 text-gray-400 flex-shrink-0" />
              Buscar por categorías
            </div>
            <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${catsOpen ? "rotate-90" : ""}`} />
          </button>

          <div className={`overflow-hidden transition-all duration-300 ${catsOpen ? "max-h-[500px]" : "max-h-0"}`}>
            <div className="bg-gray-50 border-t border-gray-100">
              {categories.map((cat) => (
                <button
                  key={cat.name}
                  onClick={() => handleCategory(cat.name)}
                  className="w-full flex items-center gap-3 pl-12 pr-5 py-3 text-sm text-gray-700 hover:bg-violet-50 hover:text-violet-700 transition-colors border-b border-gray-100/60 last:border-0"
                >
                  <div className="w-7 h-7 rounded-lg overflow-hidden flex-shrink-0 bg-gray-200">
                    <img src={cat.img} alt={cat.alt} className="w-full h-full object-cover" />
                  </div>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="my-1 border-t border-gray-100" />

          {/* Top Ofertas */}
          <button className="w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium hover:bg-gray-50 transition-colors" style={{ color: "#f97316" }}>
            <TrendingUp className="w-4 h-4 flex-shrink-0" />
            Top Ofertas
          </button>

          {/* DISABLED — descomentar para habilitar "Bajaron Hoy"
          <button className="w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium hover:bg-gray-50 transition-colors" style={{ color: "#10b981" }}>
            <TrendingDown className="w-4 h-4 flex-shrink-0" />
            Bajaron Hoy
          </button>
          */}

          {/* DISABLED — descomentar para habilitar "Emprendedores"
          <button className="w-full flex items-center gap-3 px-5 py-3.5 text-sm font-medium hover:bg-gray-50 transition-colors" style={{ color: "#6d28d9" }}>
            <Users className="w-4 h-4 flex-shrink-0" />
            Emprendedores
          </button>
          */}

          {/* DISABLED — descomentar para habilitar "Cerrar menú"
          <div className="border-t border-gray-100 p-4">
            <button onClick={onClose} className="w-full flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-700 py-2 transition-colors">
              <X className="w-4 h-4" />
              Cerrar menú
            </button>
          </div>
          */}

        </nav>
      </div>
    </>
  );
}
