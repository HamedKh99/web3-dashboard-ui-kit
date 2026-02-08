"use client";

import { motion } from "framer-motion";
import { TrendingDown, TrendingUp } from "lucide-react";

import type { Token } from "@/lib/store";

interface AssetCardProps {
  token: Token;
  index?: number;
}

export const AssetCard = ({ token, index = 0 }: AssetCardProps) => {
  const isPositive = token.change24h >= 0;
  const formattedBalance = token.balance.toLocaleString(undefined, {
    maximumFractionDigits: 4,
  });
  const formattedPrice = token.price.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
  });
  const totalValue = (token.balance * token.price).toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
  });

  return (
    <motion.div
      className="group relative overflow-hidden rounded-3xl border border-white/8 bg-white/3 p-6 backdrop-blur-xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        type: "spring",
        stiffness: 260,
        damping: 20,
        delay: index * 0.1,
      }}
      whileHover={{ y: -4 }}
    >
      {/* Directional glow overlay — color matches 24h trend */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: isPositive
            ? "linear-gradient(135deg, rgba(52,211,153,0.15), transparent 50%, rgba(52,211,153,0.08))"
            : "linear-gradient(135deg, rgba(248,113,113,0.15), transparent 50%, rgba(248,113,113,0.08))",
        }}
      />

      <div
        className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500 ${
          isPositive ? "bg-emerald-500/10" : "bg-red-500/10"
        } opacity-0 group-hover:opacity-100`}
      />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/6 text-2xl backdrop-blur-sm">
            {token.icon}
          </span>
          <div>
            <h3 className="text-lg font-bold text-white">{token.symbol}</h3>
            <p className="text-sm text-white/40">{token.name}</p>
          </div>
        </div>

        {/* 24h Change badge */}
        <motion.div
          className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-sm font-semibold ${
            isPositive
              ? "bg-emerald-500/10 text-emerald-400"
              : "bg-red-500/10 text-red-400"
          }`}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 400,
            damping: 15,
            delay: index * 0.1 + 0.3,
          }}
        >
          {isPositive ? (
            <TrendingUp className="h-4 w-4" />
          ) : (
            <TrendingDown className="h-4 w-4" />
          )}
          <span>
            {isPositive ? "+" : ""}
            {token.change24h.toFixed(2)}%
          </span>
        </motion.div>
      </div>

      <div className="my-4 h-px w-full bg-linear-to-r from-transparent via-white/8 to-transparent" />

      <div className="relative flex items-end justify-between">
        <div>
          <p className="text-sm text-white/40">Balance</p>
          <p className="font-mono text-xl font-bold text-white">
            {formattedBalance}{" "}
            <span className="text-sm font-normal text-white/50">
              {token.symbol}
            </span>
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-white/40">Value</p>
          <p className="font-mono text-lg font-semibold text-white/80">
            {totalValue}
          </p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="text-xs text-white/30">
          1 {token.symbol} = {formattedPrice}
        </span>
        {/* Decorative sparkline bars */}
        <div className="flex items-end gap-[3px]">
          {[3, 5, 4, 7, 6, 8, 5, 9, 7, 10, 8, 12].map((h, i) => (
            <motion.span
              key={i}
              className={`w-[3px] rounded-full ${
                isPositive ? "bg-emerald-500/40" : "bg-red-500/40"
              }`}
              style={{ height: h }}
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ delay: index * 0.1 + 0.4 + i * 0.03 }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};
