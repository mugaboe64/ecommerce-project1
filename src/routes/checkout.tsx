import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SectionTitle } from "@/components/ui/section-header";
import { Separator } from "@/components/ui/separator";
import { useCart } from "@/lib/hooks/use-cart";
import { useProducts } from "@/lib/hooks/use-products";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeftIcon, CreditCardIcon } from "lucide-react";

export const Route = createFileRoute("/checkout")({
  component: Checkout,
});

function Checkout() {
  const { cart } = useCart();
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

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  return (
    <div className="page-container">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" render={<Link to="/cart" />}>
          <ArrowLeftIcon className="h-4 w-4" />
        </Button>
        <SectionTitle>Checkout</SectionTitle>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>
                We'll use this email to send you details about your order.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email address</Label>
                <Input id="email" type="email" placeholder="m@example.com" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
              <CardDescription>
                Where should we send your order?
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="first-name">First name</Label>
                  <Input id="first-name" placeholder="" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="last-name">Last name</Label>
                  <Input id="last-name" placeholder="" />
                </div>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="address">Address</Label>
                <Input id="address" placeholder="" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="city">City</Label>
                  <Input id="city" placeholder="" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="zip">Zip Code</Label>
                  <Input id="zip" placeholder="" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
              <CardDescription>Select how you want to pay.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-3">
              <div className="relative flex flex-col items-center gap-2 rounded-xl border-2 border-primary bg-primary/5 p-4 cursor-pointer">
                <CreditCardIcon className="h-6 w-6 text-primary" />
                <span className="text-sm font-medium text-primary">Card</span>
              </div>
              {/* Add more payment options visually if needed */}
            </CardContent>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="card-number">Card number</Label>
                <Input id="card-number" placeholder="" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="grid gap-2">
                  <Label htmlFor="expiry">Expiry</Label>
                  <Input id="expiry" placeholder="MM/YY" />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="cvc">CVC</Label>
                  <Input id="cvc" placeholder="123" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <Card className="sticky top-20">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 text-sm ">
                  <div className="h-16 w-16 bg-muted/20 rounded-md flex items-center justify-center p-2 shrink-0">
                    <img
                      src={item.product!.thumbnail}
                      alt=""
                      className="object-contain w-full h-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <span className="font-medium line-clamp-2">
                      {item.product!.title}
                    </span>
                    <span className="text-muted-foreground">
                      Qty: {item.quantity}
                    </span>
                  </div>
                  <span className="font-medium">
                    {formatPrice(item.product!.price * item.quantity)}
                  </span>
                </div>
              ))}
              <Separator className={"bg-transparent border-t border-dashed"} />
              <div className="flex items-center justify-between font-medium text-lg pt-2">
                <span>Total</span>
                <span>{formatPrice(subtotal)}</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button className="w-full h-11 text-base">
                Pay {formatPrice(subtotal)}
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
