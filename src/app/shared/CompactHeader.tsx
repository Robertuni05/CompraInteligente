import { ShoppingCart } from "lucide-react";
import { useNavigate } from "react-router";
import { SearchBar } from "./SearchBar";

export function CompactHeader() {
  const navigate = useNavigate();
  return (
    <header style={{ background: "linear-gradient(135deg,#6d28d9 0%,#7c3aed 60%,#8b5cf6 100%)" }}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-3 sm:py-4 flex items-center gap-3 sm:gap-6">
        <button onClick={() => navigate("/")} className="flex items-center gap-2 flex-shrink-0 group">
          <ShoppingCart className="text-white w-6 h-6 group-hover:opacity-80 transition-opacity" />
          <span className="hidden sm:inline text-white font-bold text-base tracking-tight group-hover:opacity-80 transition-opacity">
            Compra Inteligente
          </span>
        </button>
        <div className="flex-1">
          <SearchBar compact />
        </div>
      </div>
    </header>
  );
}
