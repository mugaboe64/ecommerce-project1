import { createContext, useContext, useEffect, useState } from "react";
import instance from "../axios";

interface CategoriesContextType {
  categories: string[];
}

const CategoriesContext = createContext<CategoriesContextType | null>(null);
const CATEGORIES_STORAGE_KEY = "STORE-CATEGORIES";

export function CategoriesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [categories, setCategories] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(CATEGORIES_STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!localStorage.getItem(CATEGORIES_STORAGE_KEY)) {
      instance.get("/products/category-list").then((res) => {
        setCategories(res.data);
      });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(CATEGORIES_STORAGE_KEY, JSON.stringify(categories));
  }, [categories]);

  return (
    <CategoriesContext.Provider value={{ categories }}>
      {children}
    </CategoriesContext.Provider>
  );
}

export function useCategories() {
  const context = useContext(CategoriesContext);
  if (!context) {
    throw new Error("useCategories must be used within a CategoriesProvider");
  }
  return context;
}
