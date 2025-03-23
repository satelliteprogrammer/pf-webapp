import { createBrowserRouter } from "react-router";
import App from "./root";
import Banks, { loader as banksLoader } from "./routes/banks";
import Categories, { loader as categoriesLoader } from "./routes/categories";
import Transactions, {
  loader as transactionsLoader,
} from "./routes/transactions";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "transactions",
        Component: Transactions,
        loader: transactionsLoader,
      },
      {
        path: "banks",
        Component: Banks,
        loader: banksLoader,
      },
      {
        path: "categories",
        Component: Categories,
        loader: categoriesLoader,
      },
    ],
  },
]);
