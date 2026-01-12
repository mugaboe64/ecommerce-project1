import { Button } from "./ui/button";
import {
  HeartIcon,
  ShoppingBagIcon,
  LogOutIcon,
  UserIcon,
  LayoutDashboardIcon,
  MenuIcon,
  HomeIcon,
  PackageIcon,
  LayoutGridIcon,
} from "lucide-react";
import { useCart } from "@/lib/hooks/use-cart";
import { useAuth } from "@/lib/hooks/use-auth";
import { useWishlist } from "@/lib/hooks/use-wishlist";
import { Link } from "@tanstack/react-router";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./ui/drawer";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Separator } from "./ui/separator";

const Navbar = () => {
  const { cart } = useCart();
  const { wishlist } = useWishlist();
  const { isAuthenticated, logout, user } = useAuth();

  return (
    <div className="page-gutter container flex h-14 items-center justify-between py-2">
      <div className="flex gap-10">
        <Link className="" to="/">
          <span className="font-medium text-lg tracking-tight">Store</span>
        </Link>

        <div className="hidden md:flex items-center gap-5">
          <Link className="hover:text-primary transition-colors" to="/">
            <span className="text-[13px]">Home</span>
          </Link>
          <Link className="hover:text-primary transition-colors" to="/browse">
            <span className="text-[13px]">Browse</span>
          </Link>
          <Link
            className="hover:text-primary transition-colors"
            to="/categories"
          >
            <span className="text-[13px]">Categories</span>
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Drawer direction="left">
          <DrawerTrigger asChild>
            <Button size="icon" variant="ghost" className="md:hidden">
              <MenuIcon className="h-5 w-5" />
            </Button>
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Menu</DrawerTitle>
              <DrawerDescription>Navigate through the store</DrawerDescription>
            </DrawerHeader>
            <div className="flex flex-col gap-1 p-4">
              <DrawerClose asChild>
                <Link
                  to="/"
                  className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors"
                >
                  <HomeIcon className="h-4 w-4" />
                  <span className="text-sm">Home</span>
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  to="/browse"
                  className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors"
                >
                  <PackageIcon className="h-4 w-4" />
                  <span className="text-sm">Browse</span>
                </Link>
              </DrawerClose>
              <DrawerClose asChild>
                <Link
                  to="/categories"
                  className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors"
                >
                  <LayoutGridIcon className="h-4 w-4" />
                  <span className="text-sm">Categories</span>
                </Link>
              </DrawerClose>

              {isAuthenticated && (
                <>
                  <Separator className="my-2" />
                  <DrawerClose asChild>
                    <Link
                      to="/profile"
                      className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors"
                    >
                      <UserIcon className="h-4 w-4" />
                      <span className="text-sm">Profile</span>
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link
                      to="/dashboard"
                      className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors"
                    >
                      <LayoutDashboardIcon className="h-4 w-4" />
                      <span className="text-sm">Dashboard</span>
                    </Link>
                  </DrawerClose>
                  <Separator className="my-2" />
                  <DrawerClose asChild>
                    <button
                      onClick={logout}
                      className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-accent transition-colors text-destructive"
                    >
                      <LogOutIcon className="h-4 w-4" />
                      <span className="text-sm">Sign Out</span>
                    </button>
                  </DrawerClose>
                </>
              )}

              {!isAuthenticated && (
                <>
                  <Separator className="my-2" />
                  <DrawerClose asChild>
                    <Link to="/sign-in" className="w-full">
                      <Button variant="ghost" className="w-full justify-start">
                        Log In
                      </Button>
                    </Link>
                  </DrawerClose>
                  <DrawerClose asChild>
                    <Link to="/sign-up" className="w-full">
                      <Button className="w-full">Sign Up</Button>
                    </Link>
                  </DrawerClose>
                </>
              )}
            </div>
          </DrawerContent>
        </Drawer>

        <Button
          size={"icon"}
          className={"relative"}
          variant={"ghost"}
          render={<Link to="/wishlist" />}
        >
          {wishlist.length > 0 && (
            <span className="absolute -top-1 -right-1 text-[8px] bg-primary/90 border-primary border text-primary-foreground size-4 flex items-center justify-center rounded-full">
              {wishlist.length}
            </span>
          )}
          <HeartIcon className="size-4" />
        </Button>
        <Button
          size={"icon"}
          className={"relative"}
          variant={"ghost"}
          render={<Link to="/cart" />}
        >
          {cart.length > 0 && (
            <span className="absolute -top-1 -right-1 text-[8px] bg-primary/90 border-primary border text-primary-foreground size-4 flex items-center justify-center rounded-full">
              {cart.length}
            </span>
          )}
          <ShoppingBagIcon className="size-4" />
        </Button>

        <div className="h-6 w-px bg-border/50 mx-1 hidden md:block" />
        {isAuthenticated ? (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="ghost"
                  className="relative h-8 w-8 rounded-full hidden md:flex"
                >
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user?.image} alt={user?.username} />
                    <AvatarFallback className="bg-primary/10 text-primary text-xs">
                      {user?.firstName?.[0]}
                      {user?.lastName?.[0]}
                    </AvatarFallback>
                  </Avatar>
                </Button>
              }
            />
            <DropdownMenuContent className="w-56" align="end" sideOffset={8}>
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {user?.firstName} {user?.lastName}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      @{user?.username}
                    </p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link to="/profile" />}>
                  <UserIcon className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem render={<Link to="/dashboard" />}>
                  <LayoutDashboardIcon className="mr-2 h-4 w-4" />
                  <span>Dashboard</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  onClick={logout}
                  className="text-destructive focus:text-destructive"
                >
                  <LogOutIcon className="mr-2 h-4 w-4" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <div className="hidden md:flex items-center gap-2">
            <Button render={<Link to="/sign-in" />} size="sm" variant="ghost">
              Log In
            </Button>
            <Button render={<Link to="/sign-up" />} size="sm">
              Sign Up
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
