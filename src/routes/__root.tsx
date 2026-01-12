import Navbar from "@/components/navbar";
import { Toaster } from "@/components/ui/sonner";
import { useAuth } from "@/lib/hooks/use-auth";
import { cn } from "@/lib/utils";
import { Outlet, createRootRouteWithContext } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";

interface MyRouterContext {
  auth: ReturnType<typeof useAuth>;
}

export const Route = createRootRouteWithContext<MyRouterContext>()({
  component: () => (
    <>
      <div className="relative text-foreground/85 flex min-h-screen flex-col overflow-hidden supports-[overflow:clip]:overflow-clip">
        <header className="border-b bg-card dark:bg-card/50">
          <Navbar />
        </header>
        <main
          className={cn(
            "container relative grow",
            "before:-inset-y-20 before:-left-px before:absolute before:z-1 before:border-border before xl:before:border-l",
            "after:-inset-y-20 after:-right-px after:absolute after:z-1 after:border-border after xl:after:border-r"
          )}
        >
          <Outlet />
        </main>
      </div>
      <Toaster />
      <TanStackRouterDevtools />
    </>
  ),
});
