export const categories = [
  {
    name: "Tecnología",
    img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    alt: "Smartphone on desk",
  },
];

export const stores = ["Wong", "plazaVea", "Metro"];

export const SUGGESTIONS: Record<string, string[]> = {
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

export function getSuggestions(q: string): string[] {
  const lower = q.toLowerCase();
  if (!lower) return [];
  const key = Object.keys(SUGGESTIONS).find((k) => lower.includes(k));
  const pool = key ? SUGGESTIONS[key] : SUGGESTIONS.default;
  return pool.filter((s) => s.includes(lower) || lower.length >= 3);
}

export const TECH_SUBCATEGORIES = [
  { name: "Celular",    img: "https://images.unsplash.com/photo-1759588071781-2c3ba9128497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Celular" },
  { name: "Laptops",   img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Laptop" },
  { name: "Tablets",   img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Tablet" },
  { name: "Audífonos", img: "https://images.unsplash.com/photo-1545127398-14699f92334b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400", alt: "Headphones" },
];

export const CELULAR_RESULTS = [
  {
    id: 1,
    slug: "iphone-17-pro",
    name: "iPhone 17 Pro 256 GB",
    img: "https://images.unsplash.com/photo-1759588071781-2c3ba9128497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    price: 5000,
    store: "plazaVea",
  },
  {
    id: 2,
    slug: "samsung-galaxy-a07",
    name: 'Samsung Galaxy A07 6.7" 64GB 4GB RAM Black',
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    price: 399,
    store: "plazaVea",
  },
];

export const PRODUCTS: Record<string, { brand: string; name: string; img: string; stores: { name: string; price: number; badge: string | null; featured: boolean }[] }> = {
  "iphone-17-pro": {
    brand: "APPLE",
    name: "iPhone 17 Pro 256 GB",
    img: "https://images.unsplash.com/photo-1759588071781-2c3ba9128497?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    stores: [
      { name: "plazaVea", price: 5000, badge: "Precio bajo", featured: true },
      { name: "Metro",    price: 5300, badge: null,          featured: false },
      { name: "Wong",     price: 5450, badge: null,          featured: false },
    ],
  },
  "samsung-galaxy-a07": {
    brand: "SAMSUNG",
    name: 'Samsung Galaxy A07 6.7" 64GB 4GB RAM Black',
    img: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=600",
    stores: [
      { name: "plazaVea", price: 399, badge: "Precio bajo", featured: true },
      { name: "Metro",    price: 420, badge: null,          featured: false },
      { name: "Wong",     price: 435, badge: null,          featured: false },
    ],
  },
};
