import { Badge } from "@/components/ui/badge";
import { CardTitle } from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import {
  SectionDescription,
  SectionHeader,
  SectionTitle,
} from "@/components/ui/section-header";
import { useCategories } from "@/lib/hooks/use-categories";
import { useProducts } from "@/lib/hooks/use-products";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LayoutGridIcon } from "lucide-react";

export const Route = createFileRoute("/categories")({
  component: Categories,
});

function Categories() {
  const { products } = useProducts();
  const { categories } = useCategories();

  const categoriesData = categories
    .map((category) => {
      const categoryProducts = products.filter((p) => p.category === category);
      return {
        name: category,
        count: categoryProducts.length,
        image: categoryProducts[0]?.thumbnail,
      };
    })
    .filter((c) => c.count > 0);

  if (categoriesData.length === 0) {
    return (
      <Empty className="min-h-[50vh]">
        <EmptyMedia variant="icon">
          <LayoutGridIcon />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>No categories found</EmptyTitle>
          <EmptyDescription>
            Products will be organized by category once available.
          </EmptyDescription>
        </EmptyHeader>
      </Empty>
    );
  }

  return (
    <div className="page-container">
      <div className="flex items-center gap-4">
        <SectionHeader>
          <SectionTitle>Categories</SectionTitle>
          <SectionDescription>
            {categoriesData.length} categories
          </SectionDescription>
        </SectionHeader>
      </div>

      <div className="product-grid">
        {categoriesData.map((category) => (
          <Link
            key={category.name}
            to="/browse"
            search={{ category: category.name }}
            className="group"
          >
            <div className="border rounded-lg h-full overflow-hidden py-0">
              <div className="aspect-square bg-muted/20 relative">
                {category.image ? (
                  <img
                    src={category.image}
                    alt={category.name}
                    className="object-cover"
                  />
                ) : (
                  <div className="flex items-center justify-center h-full text-muted-foreground">
                    <LayoutGridIcon className="size-8" />
                  </div>
                )}
              </div>
              <div className="py-3 px-2">
                <div className="flex justify-between items-center">
                  <CardTitle className="capitalize text-sm">
                    {category.name}
                  </CardTitle>
                  <Badge variant="secondary" className="rounded-md">
                    {category.count}
                  </Badge>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
