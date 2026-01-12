import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/hooks/use-cart";
import { useProducts } from "@/lib/hooks/use-products";
import { useWishlist } from "@/lib/hooks/use-wishlist";
import { createFileRoute, Link } from "@tanstack/react-router";
import { HeartIcon, PackageXIcon, ShoppingCartIcon } from "lucide-react";
import { useState } from "react";

export const Route = createFileRoute("/product/$id")({
  component: ProductDetail,
});

function ProductDetail() {
  const { id } = Route.useParams();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();
  const [selectedImage, setSelectedImage] = useState(0);

  const product = getProductById(Number(id));

  if (!product) {
    return (
      <Empty className="min-h-[60vh]">
        <EmptyMedia variant="icon">
          <PackageXIcon />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Product not found</EmptyTitle>
          <EmptyDescription>
            The product you're looking for doesn't exist or has been removed.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button render={<Link to="/browse" />}>Back to Products</Button>
        </EmptyContent>
      </Empty>
    );
  }

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const handleWishlistToggle = () => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = () => {
    addToCart(product.id);
  };

  const images =
    product.images.length > 0 ? product.images : [product.thumbnail];

  return (
    <div className="page-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="space-y-4">
          <div className="aspect-square bg-muted rounded-lg overflow-hidden">
            <img
              src={images[selectedImage]}
              alt={product.title}
              className="w-full h-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="grid grid-cols-4 gap-4">
              {images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`aspect-square bg-muted rounded-md overflow-hidden border-2 transition-colors ${
                    selectedImage === idx
                      ? "border-primary"
                      : "border-transparent hover:border-muted-foreground"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div>
            <Badge variant="secondary" className="mb-3 capitalize">
              {product.category}
            </Badge>
            <h1 className="text-lg font-semibold tracking-tight mb-2">
              {product.title}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-sm text-muted-foreground">
                ({product.rating})
              </span>
            </div>
          </div>

          <Separator />

          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-xl font-bold">
                {formatPrice(product.price)}
              </span>
              {product.discountPercentage > 0 && (
                <Badge variant="destructive" className="text-xs">
                  {Math.round(product.discountPercentage)}% OFF
                </Badge>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              {product.availabilityStatus} • Brand: {product.brand}
            </p>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          <Separator />

          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <p className="text-muted-foreground">SKU</p>
              <p className="font-medium">{product.sku}</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">Stock</p>
              <p className="font-medium">{product.stock} units</p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">Warranty</p>
              <p className="font-medium line-clamp-1">
                {product.warrantyInformation}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-muted-foreground">Shipping</p>
              <p className="font-medium line-clamp-1">
                {product.shippingInformation}
              </p>
            </div>
          </div>

          <Separator />

          <div className="flex gap-3">
            <Button size="lg" className="flex-1" onClick={handleAddToCart}>
              <ShoppingCartIcon className="size-4 mr-2" />
              Add to Cart
            </Button>
            <Button size="lg" variant="outline" onClick={handleWishlistToggle}>
              <HeartIcon
                className={`size-4 ${
                  isInWishlist(product.id) ? "fill-current" : ""
                }`}
              />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
