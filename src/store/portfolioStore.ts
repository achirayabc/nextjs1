// src/store/portfolioStore.ts
import { create } from "zustand";
import type { PortfolioInput } from "@/lib/portfolioSchema";

type PortfolioState = {
  portfolios: PortfolioInput[];
  addPortfolio: (p: PortfolioInput) => void;
};

export const usePortfolioStore = create<PortfolioState>((set) => ({
  portfolios: [],
  addPortfolio: (p: PortfolioInput) =>
    set((state) => ({
      portfolios: [...state.portfolios, p],
    })),
}));
