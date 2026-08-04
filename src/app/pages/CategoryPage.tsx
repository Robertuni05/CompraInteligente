import { useState } from "react";
import { useNavigate } from "react-router";
import { ChevronRight, TrendingDown } from "lucide-react";
import { CompactHeader } from "../shared/CompactHeader";
import { TECH_SUBCATEGORIES, CELULAR_RESULTS } from "../shared/data";

export function CategoryPage() {
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CompactHeader />

      <main className="flex-1">
        <div className="bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <nav className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-6 flex-wrap">
              <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">Inicio</button>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">Categorías</button>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <span className="font-semibold text-foreground">Tecnología</span>
            </nav>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {TECH_SUBCATEGORIES.map((sub) => (
                <div
                  key={sub.name}
                  onClick={() => setActiveSub(sub.name)}
                  className="flex flex-col items-center gap-3 cursor-pointer group"
                >
                  <div className={`w-full aspect-square max-w-[160px] mx-auto rounded-2xl overflow-hidden bg-gray-50 transition-shadow ${activeSub === sub.name ? "ring-2 ring-violet-500 shadow-md" : "shadow-sm group-hover:shadow-md"}`}>
                    <img
                      src={sub.img}
                      alt={sub.alt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <span className={`text-sm sm:text-base font-medium text-center ${activeSub === sub.name ? "text-violet-600" : ""}`}>
                    {sub.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-100 border-t border-border min-h-[200px]">
          {activeSub === "Celular" && (
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <h2 className="text-sm sm:text-base font-semibold text-foreground mb-4 sm:mb-6">
                Resultados de búsqueda
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CELULAR_RESULTS.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => navigate(`/productos/${product.slug}`)}
                    className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer p-5 flex flex-col items-center gap-3"
                  >
                    <p className="text-sm sm:text-base font-semibold text-foreground text-center leading-snug line-clamp-2">
                      {product.name}
                    </p>
                    <div className="w-full aspect-square max-w-[140px] rounded-xl overflow-hidden bg-gray-50">
                      <img src={product.img} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">
                      S/ {product.price.toLocaleString()}
                    </p>
                    <div className="flex items-center gap-1.5 text-xs text-gray-500">
                      <TrendingDown className="w-3.5 h-3.5 text-gray-400" />
                      <span>Precio bajo en</span>
                      <span className="font-bold" style={{ color: "#6d28d9" }}>{product.store}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-border py-5 text-center text-xs sm:text-sm text-muted-foreground">
        © 2026 CompraInteligente. Diseñado y desarrollado por{" "}
        <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}
