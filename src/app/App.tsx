import { useState, useRef, useEffect } from "react";
import { Search, ShoppingCart, Send, Menu, X, TrendingDown, ChevronRight, Heart, Tag, TrendingUp, Users, LogIn } from "lucide-react";
import { compareProduct, searchProducts, type ProductComparison, type ProductSearchResult } from "./api";

// ── Data ────────────────────────────────────────────────────────────────────

const categories = [
  {
    name: "Tecnología",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Smartphone on desk",
  },
  {
    name: "Mascotas",
    img: "https://images.unsplash.com/photo-1504826260979-242151ee45b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Brown dog on beach",
  },
  {
    name: "Electrodomésticos",
    img: "https://images.unsplash.com/photo-1654064754916-e3edeb09c042?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Blender on counter",
  },
  {
    name: "Moda",
    img: "https://images.unsplash.com/photo-1445205170230-053b83016050?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Fashion clothing",
  },
  {
    name: "Hogar",
    img: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Living room sofa",
  },
  {
    name: "Deportes",
    img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Sports equipment",
  },
  {
    name: "Alimentos",
    img: "https://images.unsplash.com/photo-1506617564039-2f3b650b7010?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Food and groceries",
  },
  {
    name: "Belleza",
    img: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Beauty products",
  },
  {
    name: "Juguetes",
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Colorful toys",
  },
  {
    name: "Autos",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Cars",
  },
  {
    name: "Libros",
    img: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Books",
  },
  {
    name: "Salud",
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Health products",
  },
];

const stores = ["Wong", "plazaVea", "Metro"];

const SUGGESTIONS: Record<string, string[]> = {
  default: [
    "iphone 17 pro 256 gb",
    "iphone 17 pro 256 gb silver",
    "iphone 17 pro 256 gb azul",
    "iphone 17 pro 256 gb esim",
  ],
  samsung: [
    "samsung galaxy s25 ultra",
    "samsung galaxy s25+",
    "samsung galaxy a55",
    "samsung galaxy tab s9",
  ],
  laptop: [
    "laptop lenovo ideapad 15",
    "laptop hp pavilion 14",
    "laptop asus vivobook 16",
    "laptop dell inspiron 15",
  ],
};

function getSuggestions(q: string): string[] {
  const lower = q.toLowerCase();
  if (!lower) return [];
  const key = Object.keys(SUGGESTIONS).find((k) => lower.includes(k));
  const pool = key ? SUGGESTIONS[key] : SUGGESTIONS.default;
  return pool.filter((s) => s.includes(lower) || lower.length >= 3);
}

const TECH_SUBCATEGORIES = [
  { name: "Celular",    img: "https://images.unsplash.com/photo-1759588071781-2c3ba9128497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Celular" },
  { name: "Laptops",   img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Laptop" },
  { name: "Tablets",   img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Tablet" },
  { name: "Audífonos", img: "https://images.unsplash.com/photo-1545127398-14699f92334b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Headphones" },
];

const DEFAULT_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1759588071781-2c3ba9128497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600";

// ── Search bar (shared between views) ───────────────────────────────────────

function SearchBar({
  query,
  setQuery,
  onSearch,
  compact = false,
}: {
  query: string;
  setQuery: (v: string) => void;
  onSearch: (q: string) => void;
  compact?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const suggestions = getSuggestions(query);
  const showDrop = open && query.length > 0 && suggestions.length > 0;

  useEffect(() => {
    function handle(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handle);
    return () => document.removeEventListener("mousedown", handle);
  }, []);

  function submit(val: string) {
    setQuery(val);
    setOpen(false);
    onSearch(val);
  }

  return (
    <div className={`relative ${compact ? "w-full max-w-lg" : "max-w-xl mx-auto w-full"}`} ref={ref}>
      <div className={`flex items-center bg-white shadow-lg ${showDrop ? "rounded-t-2xl rounded-b-none" : "rounded-full"} transition-all`}>
        <input
          type="text"
          value={query}
          onChange={(e) => { setQuery(e.target.value); setOpen(true); }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Enter" && query && submit(query)}
          placeholder="Busca un producto"
          className="flex-1 bg-transparent text-gray-700 placeholder-gray-400 text-sm sm:text-base px-5 py-3 sm:py-3.5 outline-none"
        />
        {query && (
          <button onClick={() => { setQuery(""); setOpen(false); }} className="text-gray-400 hover:text-gray-600 px-2" aria-label="Limpiar">
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => query && submit(query)}
          className="bg-violet-600 hover:bg-violet-700 text-white m-1.5 rounded-full p-2.5 sm:p-3 transition-colors flex-shrink-0"
          aria-label="Buscar"
        >
          <Search className="w-4 h-4" />
        </button>
      </div>

      {showDrop && (
        <div className="absolute left-0 right-0 bg-white rounded-b-2xl shadow-xl border-t border-gray-100 z-50 overflow-hidden">
          <div className="px-5 pt-3 pb-1">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Resultados</span>
          </div>
          <ul className="pb-2">
            {suggestions.map((s) => (
              <li key={s}>
                <button
                  onMouseDown={() => submit(s)}
                  className="w-full text-left px-5 py-2.5 text-sm text-gray-700 hover:bg-violet-50 hover:text-violet-700 transition-colors flex items-center gap-3"
                >
                  <Search className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
                  {s}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

// ── Shared: compact header ────────────────────────────────────────────────────

function CompactHeader({ query, setQuery, onSearch, onHome }: {
  query: string; setQuery: (v: string) => void; onSearch: (q: string) => void; onHome: () => void;
}) {
  return (
    <header style={{ background: "linear-gradient(135deg,#6d28d9 0%,#7c3aed 60%,#8b5cf6 100%)" }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center gap-3 sm:gap-6">
        <button onClick={onHome} className="flex items-center gap-2 flex-shrink-0 group">
          <ShoppingCart className="text-white w-6 h-6 group-hover:opacity-80 transition-opacity" />
          <span className="hidden sm:inline text-white font-bold text-base tracking-tight group-hover:opacity-80 transition-opacity">
            Compra Inteligente
          </span>
        </button>
        <div className="flex-1">
          <SearchBar query={query} setQuery={setQuery} onSearch={onSearch} compact />
        </div>
      </div>
    </header>
  );
}

// ── Category page (Tecnología) ────────────────────────────────────────────────

function CategoryPage({
  query,
  setQuery,
  onSearch,
  onHome,
  onProduct,
  searchResults,
  isSearching,
  searchError,
}: {
  query: string; setQuery: (v: string) => void; onSearch: (q: string) => void;
  onHome: () => void; onProduct: (canonicalId: number) => void;
  searchResults: ProductSearchResult[];
  isSearching: boolean;
  searchError: string | null;
}) {
  const [activeSub, setActiveSub] = useState<string | null>(null);

  function handleSubClick(name: string) {
    setActiveSub(name);
    onSearch(name);
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CompactHeader query={query} setQuery={setQuery} onSearch={onSearch} onHome={onHome} />

      <main className="flex-1">
        <div className="bg-white">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-6 flex-wrap">
              <button onClick={onHome} className="hover:text-violet-600 transition-colors">Inicio</button>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <button onClick={onHome} className="hover:text-violet-600 transition-colors">Categorías</button>
              <ChevronRight className="w-3 h-3 text-gray-300" />
              <span className="font-semibold text-foreground">Tecnología</span>
            </nav>

            {/* Sub-category grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
              {TECH_SUBCATEGORIES.map((sub) => (
                <div
                  key={sub.name}
                  onClick={() => handleSubClick(sub.name)}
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

        {/* Results section — always present, shows content when a sub is selected */}
        <div className="bg-gray-100 border-t border-border min-h-[200px]">
          {(activeSub || query || isSearching || searchError) && (
            <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <h2 className="text-sm sm:text-base font-semibold text-foreground mb-4 sm:mb-6">
                Resultados de búsqueda
              </h2>
              {isSearching && (
                <div className="bg-white rounded-2xl border border-border p-6 text-sm text-muted-foreground">
                  Buscando productos...
                </div>
              )}
              {searchError && (
                <div className="bg-white rounded-2xl border border-red-200 p-6 text-sm text-red-600">
                  {searchError}
                </div>
              )}
              {!isSearching && !searchError && searchResults.length === 0 && (
                <div className="bg-white rounded-2xl border border-border p-6 text-sm text-muted-foreground">
                  Busca un producto para ver resultados del catalogo.
                </div>
              )}
              {!isSearching && !searchError && searchResults.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => onProduct(product.id)}
                    className="bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-shadow cursor-pointer p-5 flex flex-col items-center gap-3"
                  >
                    <p className="text-sm sm:text-base font-semibold text-foreground text-center leading-snug line-clamp-2">
                      {product.name}
                    </p>
                    <div className="w-full aspect-square max-w-[140px] rounded-xl overflow-hidden bg-gray-50">
                      <img src={DEFAULT_PRODUCT_IMAGE} alt={product.name} className="w-full h-full object-cover" />
                    </div>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">
                      {(product.score * 100).toFixed(0)}%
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
        © 2026 CompraInteligente. Diseñado y desarrollado por <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}

// ── Side Drawer ──────────────────────────────────────────────────────────────

function SideDrawer({
  open,
  onClose,
  onCategory,
}: {
  open: boolean;
  onClose: () => void;
  onCategory: (name: string) => void;
}) {
  const [catsOpen, setCatsOpen] = useState(false);

  useEffect(() => {
    if (!open) setCatsOpen(false);
  }, [open]);

  useEffect(() => {
    if (open) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  function handleCategory(name: string) {
    onClose();
    onCategory(name);
  }

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/40 z-40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0 pointer-events-none"}`}
      />

      {/* Drawer panel */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-in-out ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        {/* Nav items */}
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

          {/* Lista de categorías */}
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
            <button
              onClick={onClose}
              className="w-full flex items-center justify-center gap-2 text-sm text-gray-500 hover:text-gray-700 py-2 transition-colors"
            >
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

// ── Home page ────────────────────────────────────────────────────────────────

function HomePage({
  query, setQuery, onSearch, onCategory, email, setEmail,
}: {
  query: string; setQuery: (v: string) => void; onSearch: (q: string) => void;
  onCategory: (name: string) => void; email: string; setEmail: (v: string) => void;
}) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <SideDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} onCategory={onCategory} />

      <header style={{ background: "linear-gradient(135deg,#6d28d9 0%,#7c3aed 60%,#8b5cf6 100%)" }}>
        <nav className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-4 relative flex items-center">
          {/* Logo — izquierda */}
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

          {/* Links — centrados de forma absoluta para no depender del ancho del logo */}
          <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center gap-6 text-white/80 text-sm m-[0px]">
            <a href="#" className="hover:text-white transition-colors">Inicio</a>
            <button onClick={() => setDrawerOpen(true)} className="hover:text-white transition-colors">Categorías</button>
            <a href="#" className="hover:text-white transition-colors">Ofertas</a>
          </div>
        </nav>

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-20 text-center">
          <h1 className="text-white font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-tight mb-6 sm:mb-8 max-w-2xl mx-auto">
            Encuentra el mejor precio en tiempo real
          </h1>
          <SearchBar query={query} setQuery={setQuery} onSearch={onSearch} />
          <p className="mt-5 text-white/75 text-xs sm:text-sm max-w-md mx-auto">
            Compara y ahorra al comprar tus productos en las mejores tiendas del Perú.
          </p>
          <div className="mt-7 flex items-center justify-center gap-8 sm:gap-12 flex-wrap">
            {stores.map((store) => (
              <span key={store} className="text-white font-bold text-base sm:text-lg tracking-wide opacity-90 hover:opacity-100 transition-opacity cursor-pointer" style={{ fontStyle: store === "Metro" ? "italic" : "normal" }}>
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
            >Ver más<ChevronRight className="w-4 h-4" /></button>
          </div>

          {/* Featured categories preview — clicking opens drawer */}
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 sm:gap-4">
            {categories.slice(0, 6).map((cat) => (
              <button
                key={cat.name}
                onClick={() => setDrawerOpen(true)}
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
            {/* "More" tile */}
            <button
              onClick={() => setDrawerOpen(true)}
              className="flex flex-col items-center gap-2 group"
            >
              
              
            </button>
          </div>
        </section>

        <section className="bg-gray-50 border-t border-border">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
              <p className="text-foreground font-semibold text-base sm:text-lg text-center sm:text-left whitespace-nowrap">¿Quieres gastar menos?</p>
              <div className="flex w-full sm:w-auto max-w-sm">
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="Déjanos tu correo electrónico"
                  className="flex-1 sm:w-64 bg-white border border-border rounded-l-lg px-4 py-2.5 text-sm placeholder-gray-400 outline-none focus:ring-2 focus:ring-violet-300 focus:border-violet-400"
                />
                <button className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-r-lg transition-colors flex items-center justify-center" aria-label="Enviar">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-border py-5 text-center text-xs sm:text-sm text-muted-foreground">
        © 2026 CompraInteligente. Creado por <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}

// ── Product page ─────────────────────────────────────────────────────────────

function ProductPage({
  query, setQuery, onSearch, onHome, onCategory, product, isLoadingProduct, productError,
}: {
  query: string; setQuery: (v: string) => void; onSearch: (q: string) => void;
  onHome: () => void; onCategory: () => void;
  product: ProductComparison | null;
  isLoadingProduct: boolean;
  productError: string | null;
}) {
  const listings = product?.listings ?? [];
  const prices = listings
    .map((listing) => listing.online_price)
    .filter((price): price is number => price !== null);
  const bestPrice = prices.length > 0 ? Math.min(...prices) : null;
  const productName = product?.name ?? "Producto";
  const brand = productName.split(" ")[0] ?? "";

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CompactHeader query={query} setQuery={setQuery} onSearch={onSearch} onHome={onHome} />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-6 flex-wrap">
          <button onClick={onHome} className="hover:text-violet-600 transition-colors">Inicio</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <button onClick={onHome} className="hover:text-violet-600 transition-colors">Categorías</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <button onClick={onCategory} className="hover:text-violet-600 transition-colors">Tecnología</button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <span className="font-semibold text-foreground">Celular</span>
        </nav>

        {isLoadingProduct && (
          <div className="bg-white rounded-2xl border border-border p-6 text-sm text-muted-foreground">
            Cargando comparacion de precios...
          </div>
        )}

        {productError && (
          <div className="bg-white rounded-2xl border border-red-200 p-6 text-sm text-red-600">
            {productError}
          </div>
        )}

        {!isLoadingProduct && !productError && product && (
        /* Product layout */
        <div className="flex flex-col md:flex-row gap-6 lg:gap-10">
          {/* Left: image + price card */}
          <div className="w-full md:w-64 lg:w-72 flex-shrink-0">
            <div className="border border-border rounded-2xl overflow-hidden bg-white shadow-sm p-4 flex flex-col items-center gap-4">
              <img
                src={DEFAULT_PRODUCT_IMAGE}
                alt={productName}
                className="w-full max-w-[200px] aspect-square object-cover rounded-xl"
              />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Precio</p>
                <p className="text-2xl font-bold text-violet-600">
                  {bestPrice !== null ? `S/ ${bestPrice.toLocaleString()}` : "Sin precio"}
                </p>
              </div>
            </div>
          </div>

          {/* Right: product info + store rows */}
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">{brand}</p>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-6">{productName}</h1>

            <h2 className="text-base font-semibold text-foreground mb-3">Tiendas</h2>

            <div className="flex flex-col gap-3">
              {listings.length === 0 && (
                <div className="rounded-xl px-4 sm:px-5 py-3.5 border border-border bg-white text-sm text-muted-foreground">
                  Este producto canonico no tiene precios auto clasificados disponibles.
                </div>
              )}
              {listings.map((store) => {
                const featured = bestPrice !== null && store.online_price === bestPrice;
                return (
                <div
                  key={store.name}
                  className={`flex items-center gap-3 sm:gap-4 rounded-xl px-4 sm:px-5 py-3.5 transition-shadow ${
                    featured
                      ? "border-2 border-violet-200 bg-white shadow-md"
                      : "border border-border bg-white"
                  }`}
                >
                  {/* Store name */}
                  <span
                    className="w-24 sm:w-28 flex-shrink-0 font-bold text-sm sm:text-base"
                    style={{
                      color: store.name === "Metro" ? "#e4002b" : store.name === "Wong" ? "#003087" : "#6d28d9",
                      fontStyle: store.name === "Metro" ? "italic" : "normal",
                    }}
                  >
                    {store.name}
                  </span>

                  {/* Price */}
                  <div className="flex-1 flex items-center gap-1.5 min-w-0">
                    <span className="text-xs sm:text-sm text-muted-foreground">Precio</span>
                    <span className={`font-semibold text-sm sm:text-base ${featured ? "text-violet-600" : "text-foreground"}`}>
                      {store.online_price !== null ? `S/ ${store.online_price.toLocaleString()}` : "Sin precio"}
                    </span>
                    {featured && (
                      <span className="hidden sm:flex items-center gap-1 text-xs text-emerald-600 font-medium ml-1">
                        <TrendingDown className="w-3.5 h-3.5" />
                        Precio bajo
                      </span>
                    )}
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => window.open(store.url, "_blank", "noopener,noreferrer")}
                    className={`flex-shrink-0 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
                      featured
                        ? "bg-violet-600 hover:bg-violet-700 text-white"
                        : "bg-violet-100 hover:bg-violet-200 text-violet-700"
                    }`}
                  >
                    {featured ? "Comprar" : "Visitar"}
                  </button>
                </div>
              )})}
            </div>
          </div>
        </div>
        )}
      </main>

      <footer className="border-t border-border py-5 text-center text-xs sm:text-sm text-muted-foreground">
        © 2026 CompraInteligente. Diseñado y desarrollado por <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}

// ── Root ─────────────────────────────────────────────────────────────────────

type View = "home" | "category" | "product";

export default function App() {
  const [view, setView]   = useState<View>("home");
  const [query, setQuery] = useState("");
  const [email, setEmail] = useState("");
  const [searchResults, setSearchResults] = useState<ProductSearchResult[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<ProductComparison | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingProduct, setIsLoadingProduct] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [productError, setProductError] = useState<string | null>(null);

  const goHome     = () => {
    setView("home");
    setQuery("");
    setSearchResults([]);
    setSelectedProduct(null);
    setSearchError(null);
    setProductError(null);
  };
  const goCategory = () =>   setView("category");

  async function goProduct(canonicalId: number) {
    setView("product");
    setIsLoadingProduct(true);
    setProductError(null);

    try {
      const comparison = await compareProduct(canonicalId);
      setSelectedProduct(comparison);
    } catch (error) {
      setSelectedProduct(null);
      setProductError("No se pudo cargar la comparacion de precios.");
    } finally {
      setIsLoadingProduct(false);
    }
  }

  async function handleSearch(q: string) {
    setQuery(q);
    setView("category");
    setIsSearching(true);
    setSearchError(null);
    setProductError(null);

    try {
      const results = await searchProducts(q);
      setSearchResults(results);
    } catch (error) {
      setSearchResults([]);
      setSearchError("No se pudo conectar con el API de productos.");
    } finally {
      setIsSearching(false);
    }
  }
  function handleCategory(name: string) { if (name === "Tecnología") goCategory(); }

  if (view === "category") return (
    <CategoryPage
      query={query} setQuery={setQuery} onSearch={handleSearch}
      onHome={goHome} onProduct={goProduct}
      searchResults={searchResults}
      isSearching={isSearching}
      searchError={searchError}
    />
  );

  if (view === "product") return (
    <ProductPage
      query={query} setQuery={setQuery} onSearch={handleSearch}
      onHome={goHome} onCategory={goCategory}
      product={selectedProduct}
      isLoadingProduct={isLoadingProduct}
      productError={productError}
    />
  );

  return (
    <HomePage
      query={query} setQuery={setQuery} onSearch={handleSearch}
      onCategory={handleCategory} email={email} setEmail={setEmail}
    />
  );
}
