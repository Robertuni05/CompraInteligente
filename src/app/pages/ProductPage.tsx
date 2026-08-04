import { useParams, useNavigate } from "react-router";
import { ChevronRight, TrendingDown } from "lucide-react";
import { CompactHeader } from "../shared/CompactHeader";
import { PRODUCTS } from "../shared/data";

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? PRODUCTS[id] : null;

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <CompactHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground mb-2">Producto no encontrado</p>
            <button onClick={() => navigate("/")} className="text-violet-600 hover:underline text-sm">
              Volver al inicio
            </button>
          </div>
        </main>
      </div>
    );
  }

  const bestPrice = Math.min(...product.stores.map((s) => s.price));

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CompactHeader />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <nav className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-6 flex-wrap">
          <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">Inicio</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">Categorías</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <button onClick={() => navigate("/categorias")} className="hover:text-violet-600 transition-colors">Tecnología</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <span className="font-semibold text-foreground">Celular</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-6 lg:gap-10">
          <div className="w-full md:w-64 lg:w-72 flex-shrink-0">
            <div className="border border-border rounded-2xl overflow-hidden bg-white shadow-sm p-4 flex flex-col items-center gap-4">
              <img
                src={product.img}
                alt={product.name}
                className="w-full max-w-[200px] aspect-square object-cover rounded-xl"
              />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Precio</p>
                <p className="text-2xl font-bold text-violet-600">S/ {bestPrice.toLocaleString()}</p>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">{product.brand}</p>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-6">{product.name}</h1>

            <h2 className="text-base font-semibold text-foreground mb-3">Tiendas</h2>

            <div className="flex flex-col gap-3">
              {product.stores.map((store) => (
                <div
                  key={store.name}
                  className={`flex items-center gap-3 sm:gap-4 rounded-xl px-4 sm:px-5 py-3.5 transition-shadow ${
                    store.featured
                      ? "border-2 border-violet-200 bg-white shadow-md"
                      : "border border-border bg-white"
                  }`}
                >
                  <span
                    className="w-24 sm:w-28 flex-shrink-0 font-bold text-sm sm:text-base"
                    style={{
                      color: store.name === "Metro" ? "#e4002b" : store.name === "Wong" ? "#003087" : "#6d28d9",
                      fontStyle: store.name === "Metro" ? "italic" : "normal",
                    }}
                  >
                    {store.name}
                  </span>

                  <div className="flex-1 flex items-center gap-1.5 min-w-0">
                    <span className="text-xs sm:text-sm text-muted-foreground">Precio</span>
                    <span className={`font-semibold text-sm sm:text-base ${store.featured ? "text-violet-600" : "text-foreground"}`}>
                      S/ {store.price.toLocaleString()}
                    </span>
                    {store.badge && (
                      <span className="hidden sm:flex items-center gap-1 text-xs text-emerald-600 font-medium ml-1">
                        <TrendingDown className="w-3.5 h-3.5" />
                        {store.badge}
                      </span>
                    )}
                  </div>

                  <button
                    className={`flex-shrink-0 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
                      store.featured
                        ? "bg-violet-600 hover:bg-violet-700 text-white"
                        : "bg-violet-100 hover:bg-violet-200 text-violet-700"
                    }`}
                  >
                    {store.featured ? "Comprar" : "Visitar"}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-5 text-center text-xs sm:text-sm text-muted-foreground">
        © 2026 CompraInteligente. Diseñado y desarrollado por{" "}
        <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}
