"use client";

import { create } from "zustand";
import type { Address } from "viem";

import { MOCK_ADDRESS, MOCK_TOKENS } from "./constants";
import type { Token } from "./types";

export type { Token };
export type ConnectionStatus = "disconnected" | "connecting" | "connected";

export interface TransactionRequest {
  id: string;
  type: "send" | "swap" | "approve";
  token: string;
  amount: number;
  to?: Address;
  status: "pending" | "confirming" | "confirmed" | "failed";
}

export interface WalletState {
  status: ConnectionStatus;
  address: Address | null;
  balance: number; // native token balance in ETH
  chainId: number;
  tokens: Token[];
  pendingTx: TransactionRequest | null;

  connect: () => Promise<void>;
  disconnect: () => void;
  submitTransaction: (tx: Omit<TransactionRequest, "id" | "status">) => void;
  confirmTransaction: () => Promise<void>;
  cancelTransaction: () => void;
}

export const useWalletStore = create<WalletState>((set, get) => ({
  status: "disconnected",
  address: null,
  balance: 0,
  chainId: 1,
  tokens: [],
  pendingTx: null,

  connect: async () => {
    set({ status: "connecting" });

    // Simulate network delay — replace with real provider in production
    await new Promise((r) => setTimeout(r, 1_800));

    set({
      status: "connected",
      address: MOCK_ADDRESS,
      balance: 4.2069,
      chainId: 1,
      tokens: MOCK_TOKENS,
    });
  },

  disconnect: () => {
    set({
      status: "disconnected",
      address: null,
      balance: 0,
      tokens: [],
      pendingTx: null,
    });
  },

  submitTransaction: (tx) => {
    const txRequest: TransactionRequest = {
      ...tx,
      id: crypto.randomUUID(),
      status: "pending",
    };
    set({ pendingTx: txRequest });
  },

  confirmTransaction: async () => {
    const { pendingTx } = get();
    if (!pendingTx) return;

    set({ pendingTx: { ...pendingTx, status: "confirming" } });

    // Simulate on-chain confirmation — replace with real tx await
    await new Promise((r) => setTimeout(r, 2_500));

    set({ pendingTx: { ...pendingTx, status: "confirmed" } });

    // Auto-clear after success animation completes
    await new Promise((r) => setTimeout(r, 1_500));
    set({ pendingTx: null });
  },

  cancelTransaction: () => {
    set({ pendingTx: null });
  },
}));
