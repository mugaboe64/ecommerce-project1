import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { SectionTitle } from "@/components/ui/section-header";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/hooks/use-cart";
import { useProducts } from "@/lib/hooks/use-products";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  MinusIcon,
  PlusIcon,
  Trash2Icon,
  ArrowRightIcon,
  ShoppingBagIcon,
} from "lucide-react";

export const Route = createFileRoute("/cart")({
  component: Cart,
});

function Cart() {
  const { cart, removeFromCart, updateCartQuantity } = useCart();
  const { products } = useProducts();

  function findProductById(id: number) {
    return products.find((product) => product.id === id);
  }

  const cartItems = cart
    .map((item) => {
      const product = findProductById(item.productId);
      return { ...item, product };
    })
    .filter((item) => item.product !== undefined);

  const subtotal = cartItems.reduce((acc, item) => {
    return acc + item.product!.price * item.quantity;
  }, 0);

  const shipping = 0;
  const total = subtotal + shipping;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  if (cartItems.length === 0) {
    return (
      <Empty className="min-h-[60vh]">
        <EmptyMedia variant="icon">
          <ShoppingBagIcon />
        </EmptyMedia>
        <EmptyHeader>
          <EmptyTitle>Your cart is empty</EmptyTitle>
          <EmptyDescription>
            Looks like you haven't added anything to your cart yet.
          </EmptyDescription>
        </EmptyHeader>
        <Button render={<Link to="/" />} className="mt-2">
          Start Shopping
        </Button>
      </Empty>
    );
  }

  return (
    <div className="page-container">
      <div className="flex items-center justify-between">
        <SectionTitle>Shopping Cart</SectionTitle>
        <span className="text-muted-foreground text-sm border-b border-dashed">
          {cartItems.length} {cartItems.length === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((item) => (
            <Card
              key={item.id}
              className="flex py-0 flex-col sm:flex-row overflow-hidden"
            >
              <div className="w-full sm:w-40 aspect-square sm:aspect-auto bg-muted/20 flex items-center justify-center p-4">
                <img
                  src={item.product!.thumbnail}
                  alt={item.product!.title}
                  className="object-contain w-full h-full mix-blend-multiply dark:mix-blend-normal"
                />
              </div>
              <div className="flex-1 flex flex-col p-6 gap-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold text-base line-clamp-1">
                      {item.product!.title}
                    </h3>
                    <p className="text-sm max-w-lg mt-1 text-muted-foreground line-clamp-2">
                      {item.product!.description}
                    </p>
                  </div>
                  <p className="font-medium text-sm">
                    {formatPrice(item.product!.price * item.quantity)}
                  </p>
                </div>

                <div className="mt-auto flex items-center justify-between pt-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() =>
                        updateCartQuantity(
                          item.productId,
                          Math.max(1, item.quantity - 1)
                        )
                      }
                      disabled={item.quantity <= 1}
                    >
                      <MinusIcon className="h-3 w-3" />
                    </Button>
                    <span className="w-8 text-center text-sm font-medium">
                      {item.quantity}
                    </span>
                    <Button
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() =>
                        updateCartQuantity(item.productId, item.quantity + 1)
                      }
                    >
                      <PlusIcon className="h-3 w-3" />
                    </Button>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-destructive gap-1"
                    onClick={() => removeFromCart(item.productId)}
                  >
                    <Trash2Icon className="h-4 w-4" />
                    <span className="sr-only sm:not-sr-only">Remove</span>
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        <div className="lg:col-span-4">
          <Card className="sticky top-20 py-0">
            <CardHeader className="mt-3">
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className="text-emerald-600 font-medium">Free</span>
              </div>
              <Separator className={"bg-transparent border-t border-dashed"} />
              <div className="flex items-center justify-between font-medium text-sm">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </CardContent>
            <Separator className={"border-b my-0 py-0"} />
            <CardFooter className="pt-1 pb-4 px-4">
              <Button
                size={"lg"}
                className="w-full gap-2 text-sm"
                render={<Link to="/checkout" />}
              >
                Checkout <ArrowRightIcon />
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
