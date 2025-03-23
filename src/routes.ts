import { createBrowserRouter } from "react-router";
import Transactions, { loader } from "./routes/transactions";
import App from "./root";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        path: "transactions",
        Component: Transactions,
        loader: loader,
      },
    ],
  },
]);
