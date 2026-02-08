"use client";

import { useCallback, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Loader2, Power, Wallet } from "lucide-react";

import { useWalletStore } from "@/lib/store";

function truncateAddress(addr: string): string {
  return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
}

export const ConnectButton = () => {
  const { status, address, balance, connect, disconnect } = useWalletStore();
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(() => {
    if (!address) return;
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [address]);

  // --- Disconnected ---
  if (status === "disconnected") {
    return (
      <motion.button
        onClick={connect}
        className="group relative cursor-pointer overflow-hidden rounded-2xl border border-purple-500/30 bg-purple-600/10 px-8 py-4 font-semibold text-purple-300 backdrop-blur-xl transition-colors hover:border-purple-400/50 hover:bg-purple-600/20"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
      >
        {/* Glow pulse behind button */}
        <span className="absolute inset-0 -z-10 rounded-2xl bg-purple-500/20 blur-xl transition-opacity group-hover:opacity-100 opacity-0" />

        <span className="flex items-center gap-3">
          <Wallet className="h-5 w-5" />
          <span>Connect Wallet</span>
        </span>

        {/* Animated border shimmer */}
        <motion.span
          className="absolute inset-0 rounded-2xl"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(168,85,247,0.4), transparent)",
            backgroundSize: "200% 100%",
          }}
          animate={{ backgroundPosition: ["200% 0", "-200% 0"] }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
      </motion.button>
    );
  }

  // --- Connecting ---
  if (status === "connecting") {
    return (
      <motion.div
        className="relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-cyan-600/10 px-8 py-4 font-semibold text-cyan-300 backdrop-blur-xl"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 25 }}
      >
        <span className="flex items-center gap-3">
          <Loader2 className="h-5 w-5 animate-spin" />
          <span>Connecting...</span>
        </span>

        {/* Scanning line */}
        <motion.span
          className="absolute bottom-0 left-0 h-[2px] w-full bg-linear-to-r from-transparent via-cyan-400 to-transparent"
          animate={{ x: ["-100%", "100%"] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: "linear" }}
        />
      </motion.div>
    );
  }

  // --- Connected ---
  return (
    <motion.div
      className="relative flex items-center gap-3 overflow-hidden rounded-2xl border border-emerald-500/30 bg-emerald-600/10 px-4 py-3 backdrop-blur-xl"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      {/* Pulsing status dot */}
      <span className="relative flex h-3 w-3">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />
      </span>

      <div className="flex flex-col">
        <span className="font-mono text-sm font-semibold text-emerald-300">
          {truncateAddress(address!)}
        </span>
        <span className="text-xs text-emerald-500/70">
          {balance.toFixed(4)} ETH
        </span>
      </div>

      <AnimatePresence mode="wait">
        <motion.button
          key={copied ? "check" : "copy"}
          onClick={handleCopy}
          className="ml-2 cursor-pointer rounded-lg p-2 text-emerald-400/60 transition-colors hover:bg-emerald-500/10 hover:text-emerald-300"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ scale: 1, rotate: 0 }}
          exit={{ scale: 0, rotate: 90 }}
          transition={{ type: "spring", stiffness: 500, damping: 25 }}
        >
          {copied ? (
            <Check className="h-4 w-4" />
          ) : (
            <Copy className="h-4 w-4" />
          )}
        </motion.button>
      </AnimatePresence>

      <motion.button
        onClick={disconnect}
        className="ml-1 cursor-pointer rounded-lg p-2 text-red-400/60 transition-colors hover:bg-red-500/10 hover:text-red-300"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <Power className="h-4 w-4" />
      </motion.button>
    </motion.div>
  );
};
