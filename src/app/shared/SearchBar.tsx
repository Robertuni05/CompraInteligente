import { useState, useRef, useEffect } from "react";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router";
import { getSuggestions } from "./data";

export function SearchBar({ compact = false }: { compact?: boolean }) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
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
    navigate(`/productos/${encodeURIComponent(val.toLowerCase().replace(/\s+/g, "-"))}`);
  }

  return (
    <div className={`relative ${compact ? "w-full max-w-lg" : "max-w-xl mx-auto w-full"}`} ref={ref}>
      <div className={`flex items-center bg-white shadow-lg border-2 border-gray-300 hover:border-violet-500 ${showDrop ? "rounded-t-2xl rounded-b-none" : "rounded-full"} transition-all`}>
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
          className="text-violet-600 m-1.5 rounded-full p-2.5 sm:p-3 hover:opacity-80 transition-all flex-shrink-0 cursor-pointer"
          style={{ backgroundColor: "rgba(217,217,217,0.4)" }}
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
