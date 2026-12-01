import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { ChevronRight, TrendingDown } from "lucide-react";
import { CompactHeader } from "../shared/CompactHeader";
import { TECH_SUBCATEGORIES } from "../shared/data";
import { searchProducts, type ProductSearchResult } from "../api";

const DEFAULT_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1759588071781-2c3ba9128497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400";

export function CategoryPage() {
  const [activeSub, setActiveSub] = useState<string | null>(null);
  const [results, setResults] = useState<ProductSearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const query = searchParams.get("q")?.trim() ?? "";

  useEffect(() => {
    const searchTerm = query || activeSub;

    if (!searchTerm) {
      setResults([]);
      setSearchError(null);
      setIsSearching(false);
      return;
    }

    let cancelled = false;
    setIsSearching(true);
    setSearchError(null);

    searchProducts(searchTerm)
      .then((items) => {
        if (!cancelled) {
          setResults(items);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResults([]);
          setSearchError("No se pudo conectar con el API de productos.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsSearching(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [query, activeSub]);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CompactHeader />

      <main className="flex-1">
        <div className="bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            <nav className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-6 flex-wrap">
              <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">
                Inicio
              </button>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">
                Categorias
              </button>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <span className="font-semibold text-foreground">Tecnologia</span>
            </nav>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {TECH_SUBCATEGORIES.map((sub) => (
                <div
                  key={sub.name}
                  onClick={() => {
                    setActiveSub(sub.name);
                    navigate("/categorias");
                  }}
                  className="flex flex-col items-center gap-3 cursor-pointer group"
                >
                  <div
                    className={`w-full aspect-square max-w-[160px] mx-auto rounded-2xl overflow-hidden bg-gray-50 transition-shadow ${
                      activeSub === sub.name
                        ? "ring-2 ring-violet-500 shadow-md"
                        : "shadow-sm group-hover:shadow-md"
                    }`}
                  >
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
          {(query || activeSub) && (
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <h2 className="text-sm sm:text-base font-semibold text-foreground mb-4 sm:mb-6">
                Resultados de busqueda
              </h2>

              {isSearching && (
                <div className="bg-white rounded-2xl border border-border p-6 text-sm text-muted-foreground">
                  Buscando productos...
                </div>
              )}

              {!isSearching && searchError && (
                <div className="bg-white rounded-2xl border border-border p-6 text-sm text-red-600">
                  {searchError}
                </div>
              )}

              {!isSearching && !searchError && results.length === 0 && (
                <div className="bg-white rounded-2xl border border-border p-6 text-sm text-muted-foreground">
                  No se encontraron productos para esta busqueda.
                </div>
              )}

              {!isSearching && !searchError && results.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {results.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => navigate(`/productos/${product.id}`)}
                      className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer p-5 flex flex-col items-center gap-3"
                    >
                      <p className="text-sm sm:text-base font-semibold text-foreground text-center leading-snug line-clamp-2">
                        {product.name}
                      </p>
                      <div className="w-full aspect-square max-w-[140px] rounded-xl overflow-hidden bg-gray-50">
                        <img src={DEFAULT_PRODUCT_IMAGE} alt={product.name} className="w-full h-full object-cover" />
                      </div>
                      <p className="text-xl sm:text-2xl font-bold text-foreground">
                        {Math.round(product.score * 100)}%
                      </p>
                      <div className="flex items-center gap-1.5 text-xs text-gray-500">
                        <TrendingDown className="w-3.5 h-3.5 text-gray-400" />
                        <span>Coincidencia con producto canonico</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      <footer className="bg-white border-t border-border py-5 text-center text-xs sm:text-sm text-muted-foreground">
        (c) 2026 CompraInteligente. Disenado y desarrollado por{" "}
        <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}
