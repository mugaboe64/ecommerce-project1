import { Button } from "@/components/ui/button";

import { Checkbox } from "@/components/ui/checkbox";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  SectionDescription,
  SectionHeader,
  SectionTitle,
} from "@/components/ui/section-header";
import { ProductCard } from "@/components/product-card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { useCategories } from "@/lib/hooks/use-categories";
import { useProducts } from "@/lib/hooks/use-products";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { FilterIcon, SearchIcon, XIcon } from "lucide-react";
import { useEffect, useState } from "react";

type productSearch = {
  search?: string;
  category?: string;
  sort?: "price-asc" | "price-desc" | "rating-desc" | "newest";
};

export const Route = createFileRoute("/browse")({
  validateSearch: (search: Record<string, unknown>): productSearch => {
    return {
      search: search.search as string,
      category: search.category as string,
      sort: search.sort as
        | "price-asc"
        | "price-desc"
        | "rating-desc"
        | "newest",
    };
  },
  component: ProductsPage,
});

function ProductsPage() {
  const navigate = useNavigate({ from: Route.fullPath });
  const { getFilteredProducts } = useProducts();
  const { categories } = useCategories();
  const searchParams = Route.useSearch();

  const [search, setSearch] = useState(searchParams.search || "");
  const [selectedCategory, setSelectedCategory] = useState<string | undefined>(
    searchParams.category
  );
  const [sortBy, setSortBy] = useState<string | undefined>(searchParams.sort);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const updateFilters = (newParams: any) => {
    navigate({ search: (prev) => ({ ...prev, ...newParams }), replace: true });
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (search !== searchParams.search) {
        updateFilters({ search: search || undefined });
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const handleCategoryChange = (category: string) => {
    const newCategory = selectedCategory === category ? undefined : category;
    setSelectedCategory(newCategory);
    updateFilters({ category: newCategory });
  };

  const filteredProducts = getFilteredProducts({
    query: searchParams.search,
    category: searchParams.category,
    sort: searchParams.sort,
  });

  const clearFilters = () => {
    setSearch("");
    setSelectedCategory(undefined);
    setSortBy(undefined);
    navigate({ search: {} });
  };

  return (
    <div className="page-container">
      <div className="flex flex-col md:flex-row gap-8">
        <div
          className={`md:w-64 shrink-0 ${isMobileFiltersOpen ? "fixed inset-0 z-50 bg-background p-6" : "hidden md:block"}`}
        >
          <div className="flex items-center justify-between mb-6 md:hidden">
            <h2 className="text-lg font-semibold">Filters</h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMobileFiltersOpen(false)}
            >
              <XIcon className="h-4 w-4" />
            </Button>
          </div>

          <div className="space-y-6 sticky top-20">
            <div>
              <h3 className="text-sm font-medium mb-3">Search</h3>
              <div className="relative">
                <SearchIcon className="absolute left-2.5 top-1.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search products..."
                  className="pl-8"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium">Categories</h3>
                <span className="text-xs text-muted-foreground">
                  {categories.length}
                </span>
              </div>
              <div className="space-y-2 max-h-[300px] overflow-y-auto pr-2">
                {categories.map((category) => (
                  <div key={category} className="flex items-center space-x-2">
                    <Checkbox
                      id={`cat-${category}`}
                      checked={
                        selectedCategory?.toLowerCase() ===
                        category.toLowerCase()
                      }
                      onCheckedChange={() => handleCategoryChange(category)}
                    />
                    <Label
                      htmlFor={`cat-${category}`}
                      className="text-sm font-normal capitalize cursor-pointer w-full flex-1"
                    >
                      {category.replace(/-/g, " ")}
                    </Label>
                  </div>
                ))}
              </div>
            </div>

            <Button variant="outline" className="w-full" onClick={clearFilters}>
              Clear All Filters
            </Button>
          </div>
        </div>

        <div className="flex-1">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
            <SectionHeader>
              <SectionTitle>Browse Products</SectionTitle>
              <SectionDescription>
                Showing {filteredProducts.length} results
              </SectionDescription>
            </SectionHeader>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                variant="outline"
                className="md:hidden flex-1"
                onClick={() => setIsMobileFiltersOpen(true)}
              >
                <FilterIcon className="mr-2 h-4 w-4" /> Filters
              </Button>
              <Select
                value={sortBy}
                onValueChange={(v) => {
                  setSortBy(v!);
                  updateFilters({ sort: v });
                }}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue>
                    {sortBy
                      ? sortBy
                          .replace(/-/g, " ")
                          .replace(/\b\w/g, (l) => l.toUpperCase())
                      : "Sort by"}
                  </SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="price-asc">Price: Low to High</SelectItem>
                  <SelectItem value="price-desc">Price: High to Low</SelectItem>
                  <SelectItem value="rating-desc">Top Rated</SelectItem>
                  <SelectItem value="newest">Newest Arrivals</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <Empty className="py-20">
              <EmptyMedia variant="icon">
                <SearchIcon />
              </EmptyMedia>
              <EmptyHeader>
                <EmptyTitle>No products found</EmptyTitle>
                <EmptyDescription>
                  Try adjusting your filters or search query.
                </EmptyDescription>
              </EmptyHeader>
              <EmptyContent>
                <Button onClick={clearFilters}>Clear Filters</Button>
              </EmptyContent>
            </Empty>
          ) : (
            <div className="product-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  variant="minimal"
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
