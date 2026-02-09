/**
 * Shared domain types for the Web3 UI kit.
 * Kept in a separate file to avoid circular dependencies (e.g. constants ↔ store).
 */

export interface Token {
  symbol: string;
  name: string;
  balance: number;
  price: number;
  change24h: number; // percentage, e.g. +5.32 or -2.14
  icon: string; // emoji or URL placeholder
}
