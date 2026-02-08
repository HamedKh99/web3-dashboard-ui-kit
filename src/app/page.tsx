"use client";

import { motion } from "framer-motion";
import { ArrowLeftRight, Github, Send, ShieldCheck } from "lucide-react";

import { AssetCard } from "@/components/web3/AssetCard";
import { ConnectButton } from "@/components/web3/ConnectButton";
import { TransactionModal } from "@/components/web3/TransactionModal";
import { useWalletStore } from "@/lib/store";
import type { LucideIcon } from "lucide-react";
import type { Address } from "viem";

interface SectionProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

function Section({
  title,
  subtitle,
  children,
  className = "",
}: SectionProps) {
  return (
    <motion.section
      className={`flex flex-col gap-6 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div>
        <h2 className="text-2xl font-bold text-white">{title}</h2>
        {subtitle && (
          <p className="mt-1 text-sm text-white/40">{subtitle}</p>
        )}
      </div>
      {children}
    </motion.section>
  );
}

interface TransactionAction {
  label: string;
  icon: LucideIcon;
  onClick: () => void;
}

function TransactionTriggers() {
  const { status, submitTransaction } = useWalletStore();

  if (status !== "connected") return null;

  const actions: TransactionAction[] = [
    {
      label: "Send ETH",
      icon: Send,
      onClick: () =>
        submitTransaction({
          type: "send",
          token: "ETH",
          amount: 0.5,
          to: "0xDeaDbeefdEAdbeefdEadbEEFdeadbeEFdEaDbeeF" as Address,
        }),
    },
    {
      label: "Swap Tokens",
      icon: ArrowLeftRight,
      onClick: () =>
        submitTransaction({
          type: "swap",
          token: "ETH",
          amount: 1.0,
        }),
    },
    {
      label: "Approve",
      icon: ShieldCheck,
      onClick: () =>
        submitTransaction({
          type: "approve",
          token: "USDC",
          amount: 10_000,
        }),
    },
  ];

  return (
    <div className="flex flex-wrap gap-3">
      {actions.map((action) => (
        <motion.button
          key={action.label}
          onClick={action.onClick}
          className="flex cursor-pointer items-center gap-2 rounded-xl border border-white/8 bg-white/3 px-5 py-3 text-sm font-medium text-white/70 backdrop-blur-xl transition-colors hover:border-purple-500/30 hover:bg-purple-500/5 hover:text-white"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <action.icon className="h-4 w-4" />
          {action.label}
        </motion.button>
      ))}
    </div>
  );
}

export default function Home() {
  const { status, tokens } = useWalletStore();

  return (
    <div className="bg-grid relative min-h-screen">
      {/* Ambient glow orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[500px] w-[500px] rounded-full bg-purple-600/7 blur-[120px]" />
        <div className="absolute -right-40 top-60 h-[400px] w-[400px] rounded-full bg-cyan-600/5 blur-[120px]" />
        <div className="absolute bottom-20 left-1/3 h-[300px] w-[300px] rounded-full bg-pink-600/4 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-16">
        {/* ── Hero ── */}
        <motion.header
          className="flex flex-col items-center gap-6 text-center"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.div
            className="flex items-center gap-2 rounded-full border border-purple-500/20 bg-purple-500/5 px-4 py-1.5 text-xs font-medium text-purple-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400" />
            Web3 Dashboard UI Kit
          </motion.div>

          <h1 className="glow-text-purple max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
            Cyberpunk-Grade{" "}
            <span className="bg-linear-to-r from-purple-400 via-cyan-400 to-pink-400 bg-clip-text text-transparent">
              Web3 Components
            </span>
          </h1>

          <p className="max-w-xl text-lg text-white/40">
            Glassmorphic, animated, and production-ready. Built with Next.js 16,
            React 19, Tailwind CSS v4 &amp; Framer Motion.
          </p>

          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-xl border border-white/8 bg-white/3 px-5 py-2.5 text-sm text-white/50 transition-colors hover:border-white/20 hover:text-white"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Github className="h-4 w-4" />
            View on GitHub
          </motion.a>
        </motion.header>

        <div className="my-16 h-px w-full bg-linear-to-r from-transparent via-purple-500/20 to-transparent" />

        {/* ── Connect Button ── */}
        <Section
          title="Connect Button"
          subtitle="Three-state animated wallet connection with copy-to-clipboard and disconnect."
        >
          <div className="flex flex-wrap items-start gap-6">
            <ConnectButton />
          </div>
        </Section>

        {/* ── Asset Cards ── */}
        <div className="mt-16">
          <Section
            title="Asset Cards"
            subtitle={
              status === "connected"
                ? "Live portfolio from the Zustand store. Hover for glow effects."
                : "Connect your wallet above to populate the portfolio."
            }
          >
            {status === "connected" && tokens.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {tokens.map((token, i) => (
                  <AssetCard key={token.symbol} token={token} index={i} />
                ))}
              </div>
            ) : (
              <div className="flex items-center justify-center rounded-3xl border border-dashed border-white/8 bg-white/2 py-16 text-center">
                <p className="text-sm text-white/30">
                  {status === "connecting"
                    ? "Loading portfolio..."
                    : "No wallet connected. Hit Connect above."}
                </p>
              </div>
            )}
          </Section>
        </div>

        {/* ── Transaction Modal ── */}
        <div className="mt-16">
          <Section
            title="Transaction Modal"
            subtitle={
              status === "connected"
                ? "Tap an action to open the slide-to-confirm modal."
                : "Connect your wallet to trigger test transactions."
            }
          >
            <TransactionTriggers />
          </Section>
        </div>

        <footer className="mt-24 flex flex-col items-center gap-3 text-center text-xs text-white/20">
          <div className="h-px w-32 bg-linear-to-r from-transparent via-white/10 to-transparent" />
          <p>
            Built with Next.js 16 &middot; React 19 &middot; Tailwind CSS v4
            &middot; Framer Motion &middot; Zustand &middot; Viem
          </p>
          <p>&copy; {new Date().getFullYear()} Web3 Dashboard UI Kit</p>
        </footer>
      </div>

      <TransactionModal />
    </div>
  );
}
