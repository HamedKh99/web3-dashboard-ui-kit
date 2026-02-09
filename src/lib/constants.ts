import type { Address } from "viem";
import type { Token } from "./types";

// ─── Mock wallet & chain (demo only; replace with real provider in production) ───

export const MOCK_ADDRESS: Address =
  "0x1a2B3c4D5e6F7890AbCdEf1234567890aBcDeF12";

/** Default recipient used in demo "Send ETH" action */
export const DEFAULT_SEND_TO_ADDRESS: Address =
  "0xDeaDbeefdEAdbeefdEadbEEFdeadbeEFdEaDbeeF";

export const MOCK_TOKENS: Token[] = [
  {
    symbol: "ETH",
    name: "Ethereum",
    balance: 4.2069,
    price: 3_841.27,
    change24h: 5.32,
    icon: "⟠",
  },
  {
    symbol: "SOL",
    name: "Solana",
    balance: 128.5,
    price: 187.43,
    change24h: -2.14,
    icon: "◎",
  },
  {
    symbol: "ARB",
    name: "Arbitrum",
    balance: 3_200,
    price: 1.87,
    change24h: 12.7,
    icon: "🔵",
  },
  {
    symbol: "MATIC",
    name: "Polygon",
    balance: 15_000,
    price: 0.92,
    change24h: -0.45,
    icon: "🟣",
  },
];

// ─── Transaction modal copy (demo / placeholder) ───

/** Estimated gas fee string shown in transaction confirmation */
export const MOCK_EST_GAS_FEE = "~0.0024 ETH";

/** Block number string shown after successful confirmation */
export const MOCK_CONFIRMED_BLOCK = "18,294,721";
