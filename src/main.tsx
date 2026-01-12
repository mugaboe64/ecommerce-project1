import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import "./index.css";
import { routeTree } from "./routeTree.gen";
import AuthProvider, { useAuth } from "./lib/hooks/use-auth";
import CartProvider from "./lib/hooks/use-cart";
import { CategoriesProvider } from "./lib/hooks/use-categories";
import ProductProvider from "./lib/hooks/use-products";
import WishlistProvider from "./lib/hooks/use-wishlist";

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  context: {
    auth: undefined!,
  },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function InnerApp() {
  const auth = useAuth();
  return <RouterProvider router={router} context={{ auth }} />;
}

function App() {
  return (
    <AuthProvider>
      <ProductProvider>
        <CategoriesProvider>
          <WishlistProvider>
            <CartProvider>
              <InnerApp />
            </CartProvider>
          </WishlistProvider>
        </CategoriesProvider>
      </ProductProvider>
    </AuthProvider>
  );
}

const rootElement = document.getElementById("root")!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <App />
    </StrictMode>
  );
}
