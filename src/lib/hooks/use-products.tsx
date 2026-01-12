import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
} from "react";
import type { Product } from "../types";
import instance from "../axios";

type Filters = {
  query?: string;
  category?: string;
  sort?: "price-asc" | "price-desc" | "rating-desc" | "newest";
};

interface ProductContextType {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (product: Product) => void;
  deleteProduct: (id: number) => void;
  getProductById: (id: number) => Product | undefined;
  getFilteredProducts: (filters: Filters) => Product[];
  getFeatured: (limit?: number) => Product[];
  getPopular: (limit?: number) => Product[];
  getOnSale: (limit?: number) => Product[];
  getNewArrivals: (limit?: number) => Product[];
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);
const PRODUCTS_KEY = "STORE-PRODUCTS";

const loadFromStorage = (): Product[] => {
  try {
    const data = localStorage.getItem(PRODUCTS_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(loadFromStorage);

  useEffect(() => {
    if (products.length === 0) {
      instance
        .get("/products?limit=0")
        .then((res) => setProducts(res.data.products))
        .catch(() => {});
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(products));
  }, [products]);

  const addProduct = useCallback((product: Product) => {
    setProducts((prev) => [...prev, product]);
  }, []);

  const updateProduct = useCallback((product: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === product.id ? product : p))
    );
  }, []);

  const deleteProduct = useCallback((id: number) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const getProductById = useCallback(
    (id: number) => products.find((p) => p.id === id),
    [products]
  );

  const getFilteredProducts = useCallback(
    ({ query, category, sort }: Filters) => {
      let result = [...products];

      if (query) {
        result = result.filter((p) =>
          p.title.toLowerCase().includes(query.toLowerCase())
        );
      }

      if (category && category !== "all") {
        result = result.filter(
          (p) => p.category.toLowerCase() === category.toLowerCase()
        );
      }

      if (sort) {
        const sortMap = {
          "price-asc": (a: Product, b: Product) => a.price - b.price,
          "price-desc": (a: Product, b: Product) => b.price - a.price,
          "rating-desc": (a: Product, b: Product) => b.rating - a.rating,
          newest: (a: Product, b: Product) => b.id - a.id,
        };

        result.sort(sortMap[sort]);
      }

      return result;
    },
    [products]
  );

  const getFeatured = useCallback(
    (limit = 8) => products.slice(0, limit),
    [products]
  );

  const getPopular = useCallback(
    (limit = 8) =>
      [...products].sort((a, b) => b.rating - a.rating).slice(0, limit),
    [products]
  );

  const getOnSale = useCallback(
    (limit = 8) =>
      products.filter((p) => p.discountPercentage > 10).slice(0, limit),
    [products]
  );

  const getNewArrivals = useCallback(
    (limit = 8) =>
      [...products].sort((a, b) => b.id - a.id).slice(0, limit),
    [products]
  );

  const value = useMemo(
    () => ({
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      getProductById,
      getFilteredProducts,
      getFeatured,
      getPopular,
      getOnSale,
      getNewArrivals,
    }),
    [products]
  );

  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

export default ProductProvider;

export function useProducts() {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error("useProducts must be used within ProductProvider");
  }
  return context;
}

