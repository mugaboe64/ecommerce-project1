import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useCart } from "@/lib/hooks/use-cart";
import { useWishlist } from "@/lib/hooks/use-wishlist";
import type { Product } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Link } from "@tanstack/react-router";
import { HeartIcon, PlusIcon, StarIcon } from "lucide-react";

interface ProductCardProps {
  product: Product;
  variant?: "default" | "minimal";
}

export function ProductCard({
  product,
  variant = "default",
}: ProductCardProps) {
  const { addToCart } = useCart();
  const { wishlist, addToWishlist, removeFromWishlist } = useWishlist();
  const isMinimal = variant === "minimal";
  const isInWishlist = wishlist.some((item) => item.id === product.id);

  const toggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isInWishlist) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  return (
    <Card
      className={cn(
        "relative w-full overflow-hidden gap-0 py-0 group"
        // isMinimal && "border-none bg-transparent"
      )}
    >
      <Link
        to="/product/$id"
        params={{ id: String(product.id) }}
        className="block"
      >
        <div
          className={cn(
            "aspect-square bg-muted relative overflow-hidden"
            // isMinimal && "mb-2"
          )}
        >
          <img
            src={product.thumbnail}
            alt={product.title}
            title={product.title}
            loading="lazy"
            className="object-cover w-full h-full"
            onError={(e) => {
              e.currentTarget.src =
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect width='400' height='400' fill='%23f3f4f6'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='20' fill='%239ca3af'%3ENo Image%3C/text%3E%3C/svg%3E";
            }}
          />
          {isMinimal && (
            <div className="absolute top-2 right-2">
              <Button
                size="icon-sm"
                className="rounded-full"
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product.id);
                }}
              >
                <PlusIcon />
              </Button>
            </div>
          )}
        </div>
        <CardContent
          className={cn(isMinimal ? "px-2 py-2 space-y-1" : "p-3 space-y-2")}
        >
          <CardHeader className="p-0 gap-1">
            <CardTitle
              className={cn(
                "line-clamp-1",
                isMinimal ? "text-[13px]" : "text-[13px] md:text-base"
              )}
            >
              {product.title}
            </CardTitle>
            {!isMinimal && (
              <CardDescription className="line-clamp-2">
                {product.description}
              </CardDescription>
            )}
          </CardHeader>
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <p
                className={cn(
                  "font-medium",
                  product.discountPercentage > 0 &&
                    "line-through text-muted-foreground text-[10px]"
                )}
              >
                ${product.price.toFixed(2)}
              </p>
              {product.discountPercentage > 0 && (
                <p
                  className={cn(
                    "font-medium",
                    isMinimal ? "text-[12px]" : "text-sm"
                  )}
                >
                  $
                  {(
                    (product.price * (100 - product.discountPercentage)) /
                    100
                  ).toFixed(2)}
                </p>
              )}
            </div>
            <div className="flex items-center gap-0.5 text-[10px] font-medium text-muted-foreground">
              <StarIcon className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
              <span>{product.rating}</span>
            </div>
          </div>
          {!isMinimal && (
            <CardFooter className="p-0 pt-2 gap-2">
              <Button
                className="flex-1"
                onClick={(e) => {
                  e.preventDefault();
                  addToCart(product.id);
                }}
              >
                Add to Cart
              </Button>
              <Button size="icon" variant="outline" onClick={toggleWishlist}>
                <HeartIcon
                  className={cn("h-4 w-4", isInWishlist && "fill-current")}
                />
              </Button>
            </CardFooter>
          )}
        </CardContent>
      </Link>
    </Card>
  );
}
