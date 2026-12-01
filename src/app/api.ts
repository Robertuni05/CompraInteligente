const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:8000";

export type ProductSearchResult = {
  id: number;
  name: string;
  score: number;
};

export type ProductListing = {
  store: string;
  product_name: string;
  regular_price: number | null;
  online_price: number | null;
  discount_pct: number | null;
  currency: string;
  url: string;
};

export type ProductComparison = {
  canonical_id: number;
  name: string;
  image_url: string | null;
  listings: ProductListing[];
};

async function getJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL}${path}`);

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`);
  }

  return response.json();
}

export function searchProducts(query: string, limit = 12) {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
  });

  return getJson<ProductSearchResult[]>(`/api/products/search?${params}`);
}

export function suggestProducts(query: string, limit = 8) {
  const params = new URLSearchParams({
    q: query,
    limit: String(limit),
  });

  return getJson<ProductSearchResult[]>(`/api/products/search?${params}`);
}

export function compareProduct(canonicalId: number) {
  return getJson<ProductComparison>(`/api/products/${canonicalId}/compare`);
}
