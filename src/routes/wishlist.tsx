import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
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
import { useWishlist } from "@/lib/hooks/use-wishlist";
import { createFileRoute, Link } from "@tanstack/react-router";
import { HeartIcon } from "lucide-react";

export const Route = createFileRoute("/wishlist")({
  component: WishlistPage,
});

function WishlistPage() {
  const { wishlist } = useWishlist();

  if (wishlist.length === 0) {
    return (
      <Empty className="min-h-[60vh]">
        <EmptyMedia variant="icon">
          <HeartIcon />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Your wishlist is empty</EmptyTitle>
          <EmptyDescription>
            Explore our products and add your favorites to your wishlist!
          </EmptyDescription>
        </EmptyHeader>
        <Button render={<Link to="/browse" />} className="mt-2">
          Browse Products
        </Button>
      </Empty>
    );
  }

  return (
    <div className="page-container">
      <SectionHeader className="mb-8">
        <SectionTitle>My Wishlist</SectionTitle>
        <SectionDescription>
          {wishlist.length} {wishlist.length === 1 ? "item" : "items"}
        </SectionDescription>
      </SectionHeader>

      <div className="product-grid">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
