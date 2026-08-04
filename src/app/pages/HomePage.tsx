import { useState } from "react";
import { useNavigate } from "react-router";
import { ShoppingCart, Menu, ChevronRight, Send } from "lucide-react";
import { SearchBar } from "../shared/SearchBar";
import { SideDrawer } from "../shared/SideDrawer";
import { categories, stores } from "../shared/data";

export function HomePage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <header style={{ background: "linear-gradient(135deg,#6d28d9 0%,#7c3aed 60%,#8b5cf6 100%)" }}>
        <nav className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-4 relative flex items-center">
          <div className="flex items-center gap-3 flex-shrink-0">
            <button
              onClick={() => setDrawerOpen(true)}
              className="text-white/80 hover:text-white p-1 transition-colors"
              aria-label="Abrir menú"
            >
              <Menu className="w-5 h-5 sm:w-6 sm:h-6" />
            </button>
            <div className="flex items-center gap-2">
              <ShoppingCart className="text-white w-6 h-6 sm:w-7 sm:h-7 flex-shrink-0" />
              <span className="text-white font-bold text-base sm:text-lg tracking-tight">Compra Inteligente</span>
            </div>
          </div>

          <div className="hidden md:flex absolute right-0 items-center gap-6 text-white/80 text-sm">
            <a href="#" className="hover:text-white transition-colors">Inicio</a>
            <button onClick={() => setDrawerOpen(true)} className="hover:text-white transition-colors">Categorías</button>
            <a href="#" className="hover:text-white transition-colors">Ofertas</a>
          </div>
        </nav>

        <div className="mx-auto max-w-5xl text-center px-4 py-12 sm:py-16">
          <h1 className="text-white font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 sm:mb-8 max-w-2xl mx-auto">
            Encuentra el mejor precio en tiempo real
          </h1>
          <SearchBar />
          <p className="text-white/75 text-center mt-5 text-sm sm:text-base">
            Compara y ahorra al comprar tus productos en las mejores tiendas del Perú.
          </p>
          <div className="flex items-center justify-center gap-8 sm:gap-12 flex-wrap mt-7">
            {stores.map((store) => (
              <span
                key={store}
                className="text-white font-bold tracking-wide opacity-90 hover:opacity-100 transition-opacity cursor-pointer text-lg sm:text-xl"
                style={{ fontStyle: store === "Metro" ? "italic" : "normal" }}
              >
                {store}
              </span>
            ))}
          </div>
        </div>
      </header>

      <main className="flex-1 bg-white">
        <section id="categorias" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-foreground font-semibold text-base sm:text-lg">Categorías</h2>
            <button
              onClick={() => setDrawerOpen(true)}
              className="text-sm text-violet-600 hover:text-violet-700 font-medium transition-colors flex items-center gap-1"
            >
              Ver más
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat.name}
                onClick={() => cat.name === "Tecnología" ? navigate("/categorias") : setDrawerOpen(true)}
                className="flex flex-col items-center gap-2 group"
              >
                <div className="w-full aspect-square rounded-2xl overflow-hidden bg-gray-50 shadow-sm group-hover:shadow-md transition-shadow">
                  <img
                    src={cat.img}
                    alt={cat.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <span className="text-foreground text-xs sm:text-sm font-medium text-center leading-tight line-clamp-2">
                  {cat.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="bg-gray-50 border-t border-border">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <p className="text-foreground font-semibold text-base sm:text-lg text-center sm:text-left whitespace-nowrap">
                ¿Quieres gastar menos?
              </p>
              <div className="flex w-full sm:w-auto max-w-sm">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Déjanos tu correo electrónico"
                  className="flex-1 sm:w-64 bg-white border border-border rounded-l-lg px-4 py-2.5 text-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                />
                <button
                  className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-r-lg transition-colors flex items-center justify-center"
                  aria-label="Enviar"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-border py-5 text-center text-xs sm:text-sm text-muted-foreground">
        © 2026 CompraInteligente. Creado por{" "}
        <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}
