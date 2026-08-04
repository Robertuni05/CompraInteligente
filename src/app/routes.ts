import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { CategoryPage } from "./pages/CategoryPage";
import { ProductPage } from "./pages/ProductPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: HomePage,
  },
  {
    path: "/categorias",
    Component: CategoryPage,
  },
  {
    path: "/productos/:id",
    Component: ProductPage,
  },
]);
