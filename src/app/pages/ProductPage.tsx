import { useEffect, useMemo, useState } from "react";
import { useParams, useNavigate } from "react-router";
import { ChevronRight, TrendingDown } from "lucide-react";
import { CompactHeader } from "../shared/CompactHeader";
import { compareProduct, type ProductComparison, type ProductListing } from "../api";

const DEFAULT_PRODUCT_IMAGE =
  "https://images.unsplash.com/photo-1759588071781-2c3ba9128497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600";

function getPrice(listing: ProductListing) {
  return listing.online_price ?? listing.regular_price;
}

function formatPrice(value: number | null | undefined, currency = "S/") {
  if (value == null) {
    return "No disponible";
  }

  return `${currency} ${Number(value).toLocaleString("es-PE")}`;
}

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const canonicalId = Number(id);
  const [product, setProduct] = useState<ProductComparison | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [productError, setProductError] = useState<string | null>(null);

  useEffect(() => {
    if (!Number.isFinite(canonicalId)) {
      setProduct(null);
      setProductError("Producto no encontrado.");
      return;
    }

    let cancelled = false;
    setIsLoading(true);
    setProductError(null);

    compareProduct(canonicalId)
      .then((comparison) => {
        if (!cancelled) {
          setProduct(comparison);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProduct(null);
          setProductError("No se pudo cargar la comparacion de precios.");
        }
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [canonicalId]);

  const sortedListings = useMemo(() => {
    if (!product) {
      return [];
    }

    return [...product.listings].sort((a, b) => {
      const aPrice = getPrice(a) ?? Number.POSITIVE_INFINITY;
      const bPrice = getPrice(b) ?? Number.POSITIVE_INFINITY;
      return aPrice - bPrice;
    });
  }, [product]);

  const bestPrice = sortedListings.length > 0 ? getPrice(sortedListings[0]) : null;
  const brand = product?.name.split(" ")[0]?.toUpperCase() ?? "PRODUCTO";
  const productImage = product?.image_url ?? DEFAULT_PRODUCT_IMAGE;

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <CompactHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="bg-white rounded-2xl border border-border p-6 text-sm text-muted-foreground">
            Cargando comparacion de precios...
          </div>
        </main>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <CompactHeader />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-lg font-semibold text-foreground mb-2">
              {productError ?? "Producto no encontrado"}
            </p>
            <button onClick={() => navigate("/")} className="text-violet-600 hover:underline text-sm">
              Volver al inicio
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <CompactHeader />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <nav className="flex items-center gap-1 text-xs sm:text-sm text-muted-foreground mb-6 flex-wrap">
          <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">
            Inicio
          </button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <button onClick={() => navigate("/")} className="hover:text-violet-600 transition-colors">
            Categorias
          </button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <button onClick={() => navigate("/categorias")} className="hover:text-violet-600 transition-colors">
            Tecnologia
          </button>
          <ChevronRight className="w-3 h-3 text-gray-300" />
          <span className="font-semibold text-foreground">Producto canonico</span>
        </nav>

        <div className="flex flex-col md:flex-row gap-6 lg:gap-10">
          <div className="w-full md:w-64 lg:w-72 flex-shrink-0">
            <div className="border border-border rounded-2xl overflow-hidden bg-white shadow-sm p-4 flex flex-col items-center gap-4">
              <img
                src={productImage}
                alt={product.name}
                className="w-full max-w-[200px] aspect-square object-cover rounded-xl"
                onError={(event) => {
                  event.currentTarget.src = DEFAULT_PRODUCT_IMAGE;
                }}
              />
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Precio</p>
                <p className="text-2xl font-bold text-violet-600">
                  {formatPrice(bestPrice, sortedListings[0]?.currency ?? "S/")}
                </p>
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-1">
              {brand}
            </p>
            <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-foreground mb-6">
              {product.name}
            </h1>

            <h2 className="text-base font-semibold text-foreground mb-3">Tiendas</h2>

            {sortedListings.length === 0 ? (
              <div className="bg-white rounded-xl border border-border p-5 text-sm text-muted-foreground">
                Este producto canonico no tiene productos auto-matched para comparar.
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {sortedListings.map((store, index) => {
                  const price = getPrice(store);
                  const featured = index === 0;

                  return (
                    <div
                      key={`${store.store}-${store.product_name}-${index}`}
                      className={`flex items-center gap-3 sm:gap-4 rounded-xl px-4 sm:px-5 py-3.5 transition-shadow ${
                        featured
                          ? "border-2 border-violet-200 bg-white shadow-md"
                          : "border border-border bg-white"
                      }`}
                    >
                      <span
                        className="w-24 sm:w-28 flex-shrink-0 font-bold text-sm sm:text-base"
                        style={{
                          color: store.store === "Metro" ? "#e4002b" : store.store === "Wong" ? "#003087" : "#6d28d9",
                          fontStyle: store.store === "Metro" ? "italic" : "normal",
                        }}
                      >
                        {store.store}
                      </span>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs sm:text-sm text-muted-foreground">Precio</span>
                          <span className={`font-semibold text-sm sm:text-base ${featured ? "text-violet-600" : "text-foreground"}`}>
                            {formatPrice(price, store.currency)}
                          </span>
                          {featured && (
                            <span className="hidden sm:flex items-center gap-1 text-xs text-emerald-600 font-medium ml-1">
                              <TrendingDown className="w-3.5 h-3.5" />
                              Precio bajo
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground truncate">
                          {store.product_name}
                        </p>
                      </div>

                      <a
                        href={store.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`flex-shrink-0 text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg transition-colors ${
                          featured
                            ? "bg-violet-600 hover:bg-violet-700 text-white"
                            : "bg-violet-100 hover:bg-violet-200 text-violet-700"
                        }`}
                      >
                        {featured ? "Comprar" : "Visitar"}
                      </a>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-border py-5 text-center text-xs sm:text-sm text-muted-foreground">
        (c) 2026 CompraInteligente. Disenado y desarrollado por{" "}
        <span className="font-semibold text-foreground">Gradient Tech</span>.
      </footer>
    </div>
  );
}
