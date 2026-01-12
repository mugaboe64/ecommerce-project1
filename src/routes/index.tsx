import { Button } from "@/components/ui/button";
import {
  SectionDescription,
  SectionHeader,
  SectionTitle,
} from "@/components/ui/section-header";
import { ProductCard } from "@/components/product-card";
import { useProducts } from "@/lib/hooks/use-products";
import { useWishlist } from "@/lib/hooks/use-wishlist";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRightIcon, Loader2Icon } from "lucide-react";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  const { products, getFeatured, getPopular, getOnSale, getNewArrivals } =
    useProducts();
  const { wishlist } = useWishlist();

  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2Icon className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  const featuredProducts = getFeatured();
  const popularProducts = getPopular();
  const onSaleProducts = getOnSale();
  const newArrivals = getNewArrivals();

  return (
    <div className="flex flex-col gap-16 pb-12">
      <section className="relative overflow-hidden bg-muted/40 py-24 lg:py-32">
        <div className="container page-gutter relative z-10 flex flex-col items-center text-center gap-6">
          <div className="inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 border-transparent bg-primary text-primary-foreground hover:bg-primary/80">
            New Collection
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight lg:text-4xl max-w-2xl">
            Discover Premium Products for Your Lifestyle
          </h1>
          <p className="max-w-[500px] text-muted-foreground">
            Explore our curated selection of high-quality items designed to
            enhance your everyday life.
          </p>
          <div className="flex gap-4">
            <Button size="lg" render={<Link to="/browse" />}>
              Shop Now
            </Button>
            <Button
              variant="outline"
              size="lg"
              render={<Link to="/categories" />}
            >
              Browse Categories
            </Button>
          </div>
        </div>
      </section>

      <section className="container page-section">
        <div className="section-row">
          <SectionHeader>
            <SectionTitle>Featured Products</SectionTitle>
            <SectionDescription>
              Handpicked items just for you
            </SectionDescription>
          </SectionHeader>

          <Button
            variant="ghost"
            className="gap-2"
            render={<Link to="/browse" />}
          >
            View All <ArrowRightIcon className="w-4 h-4" />
          </Button>
        </div>

        <div className="product-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {popularProducts.length > 0 && (
        <section className="container page-section">
          <div className="section-row">
            <SectionHeader>
              <SectionTitle>Popular Right Now</SectionTitle>
              <SectionDescription>
                Top rated by our customers
              </SectionDescription>
            </SectionHeader>

            <Button
              variant="ghost"
              className="gap-2"
              render={<Link to="/browse" search={{ sort: "rating-desc" }} />}
            >
              View All <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </div>

          <div className="product-grid">
            {popularProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {onSaleProducts.length > 0 && (
        <section className="container page-section">
          <div className="section-row">
            <SectionHeader>
              <SectionTitle>Special Deals</SectionTitle>
              <SectionDescription>
                Don't miss out on these amazing offers
              </SectionDescription>
            </SectionHeader>

            <Button
              variant="ghost"
              className="gap-2"
              render={<Link to="/browse" />}
            >
              View All <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </div>

          <div className="product-grid">
            {onSaleProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {wishlist.length > 0 && (
        <section className="container page-section">
          <div className="section-row">
            <SectionHeader>
              <SectionTitle>Your Wishlist</SectionTitle>
              <SectionDescription>
                Items you've saved for later
              </SectionDescription>
            </SectionHeader>

            <Button
              variant="ghost"
              className="gap-2"
              render={<Link to="/wishlist" />}
            >
              View All <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </div>

          <div className="product-grid">
            {wishlist.slice(0, 4).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {newArrivals.length > 0 && (
        <section className="container page-section">
          <div className="section-row">
            <SectionHeader>
              <SectionTitle>New Arrivals</SectionTitle>
              <SectionDescription>Fresh products just added</SectionDescription>
            </SectionHeader>

            <Button
              variant="ghost"
              className="gap-2"
              render={<Link to="/browse" search={{ sort: "newest" }} />}
            >
              View All <ArrowRightIcon className="w-4 h-4" />
            </Button>
          </div>

          <div className="product-grid">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
