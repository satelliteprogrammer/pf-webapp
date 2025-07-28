import { createContext } from "react";

type Category = {
  name: string;
  group: { name: string } | undefined;
};

export const CategoryContext = createContext<Category[]>([]);
