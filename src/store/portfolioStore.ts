import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { PortfolioInput } from "@/lib/portfolioSchema";

type PortfolioState = {
  portfolios: PortfolioInput[];
  addPortfolio: (p: PortfolioInput) => void;
};

export const usePortfolioStore = create(
  persist<PortfolioState>(
    (set) => ({
      portfolios: [],
      addPortfolio: (p) =>
        set((state) => ({
          portfolios: [...state.portfolios, p],
        })),
    }),
    { name: "portfolio-storage" } 
  )
);
