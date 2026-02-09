"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useTransform,
} from "framer-motion";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Fuel,
  Loader2,
  X,
} from "lucide-react";

import {
  MOCK_CONFIRMED_BLOCK,
  MOCK_EST_GAS_FEE,
} from "@/lib/constants";
import { useWalletStore } from "@/lib/store";
import type { PanInfo } from "framer-motion";

interface SlideToConfirmProps {
  onConfirm: () => void;
}

/**
 * Drag-to-confirm track. The user drags a thumb across the track to trigger
 * confirmation. `useMotionValue` tracks the x position; `useTransform` maps
 * it to a fill percentage and fading instruction text.
 */
function SlideToConfirm({ onConfirm }: SlideToConfirmProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [trackWidth, setTrackWidth] = useState(0);
  const x = useMotionValue(0);
  const thumbSize = 56;

  useEffect(() => {
    if (trackRef.current) {
      setTrackWidth(trackRef.current.offsetWidth - thumbSize);
    }
  }, []);

  const fillWidth = useTransform(x, [0, trackWidth || 1], ["0%", "100%"]);
  const textOpacity = useTransform(x, [0, (trackWidth || 1) * 0.4], [1, 0]);

  const handleDragEnd = useCallback(
    (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
      const threshold = (trackWidth || 200) * 0.85;
      if (info.point.x !== undefined && x.get() >= threshold) {
        onConfirm();
      }
    },
    [trackWidth, onConfirm, x],
  );

  return (
    <div
      ref={trackRef}
      className="relative h-14 w-full overflow-hidden rounded-2xl border border-white/8 bg-white/4"
    >
      <motion.div
        className="absolute inset-y-0 left-0 rounded-2xl bg-linear-to-r from-purple-600/30 to-cyan-500/30"
        style={{ width: fillWidth }}
      />

      <motion.span
        className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-sm font-medium text-white/40"
        style={{ opacity: textOpacity }}
      >
        <span>Slide to confirm</span>
        <ChevronRight className="h-4 w-4" />
        <ChevronRight className="-ml-2 h-4 w-4 opacity-60" />
        <ChevronRight className="-ml-2 h-4 w-4 opacity-30" />
      </motion.span>

      <motion.div
        className="absolute left-0 top-0 z-10 flex h-14 w-14 cursor-grab items-center justify-center rounded-2xl border border-white/10 bg-linear-to-br from-purple-500 to-cyan-500 shadow-lg shadow-purple-500/20 active:cursor-grabbing"
        drag="x"
        dragConstraints={{ left: 0, right: trackWidth }}
        dragElastic={0}
        dragMomentum={false}
        style={{ x }}
        onDragEnd={handleDragEnd}
        whileDrag={{ scale: 1.05 }}
      >
        <ArrowRight className="h-5 w-5 text-white" />
      </motion.div>
    </div>
  );
}

export const TransactionModal = () => {
  const { pendingTx, confirmTransaction, cancelTransaction } =
    useWalletStore();

  const isOpen = pendingTx !== null;
  const isConfirming = pendingTx?.status === "confirming";
  const isConfirmed = pendingTx?.status === "confirmed";
  const isFailed = pendingTx?.status === "failed";

  const handleConfirm = useCallback(() => {
    confirmTransaction();
  }, [confirmTransaction]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={
              !isConfirming && !isConfirmed ? cancelTransaction : undefined
            }
          />

          {/* Modal */}
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/8 bg-surface/90 p-6 shadow-2xl backdrop-blur-xl"
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              transition={{ type: "spring", stiffness: 350, damping: 25 }}
            >
              {!isConfirming && !isConfirmed && (
                <button
                  onClick={cancelTransaction}
                  className="absolute right-4 top-4 rounded-xl p-2 text-white/30 transition-colors hover:bg-white/5 hover:text-white/60"
                >
                  <X className="h-5 w-5" />
                </button>
              )}

              <AnimatePresence mode="wait">
                {/* ---- Pending ---- */}
                {pendingTx?.status === "pending" && (
                  <motion.div
                    key="pending"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col gap-5"
                  >
                    <h2 className="text-xl font-bold text-white">
                      Confirm Transaction
                    </h2>

                    <div className="rounded-2xl border border-white/6 bg-white/3 p-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-white/40">
                            {pendingTx.type === "send"
                              ? "Sending"
                              : pendingTx.type === "swap"
                                ? "Swapping"
                                : "Approving"}
                          </p>
                          <p className="mt-1 font-mono text-2xl font-bold text-white">
                            {pendingTx.amount}{" "}
                            <span className="text-base text-white/50">
                              {pendingTx.token}
                            </span>
                          </p>
                        </div>
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-500/10 text-2xl">
                          ⟠
                        </div>
                      </div>

                      {pendingTx.to && (
                        <div className="mt-3 flex items-center gap-2 text-sm">
                          <span className="text-white/30">To:</span>
                          <span className="font-mono text-white/60">
                            {pendingTx.to.slice(0, 10)}...
                            {pendingTx.to.slice(-8)}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-white/4 bg-white/2 px-4 py-3">
                      <div className="flex items-center gap-2 text-sm text-white/40">
                        <Fuel className="h-4 w-4" />
                        <span>Est. Gas Fee</span>
                      </div>
                      <span className="font-mono text-sm text-white/60">
                        {MOCK_EST_GAS_FEE}
                      </span>
                    </div>

                    <SlideToConfirm onConfirm={handleConfirm} />
                  </motion.div>
                )}

                {/* ---- Confirming ---- */}
                {isConfirming && (
                  <motion.div
                    key="confirming"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col items-center gap-4 py-8"
                  >
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                      }}
                    >
                      <Loader2 className="h-12 w-12 text-cyan-400" />
                    </motion.div>
                    <h2 className="text-xl font-bold text-white">
                      Confirming...
                    </h2>
                    <p className="text-center text-sm text-white/40">
                      Waiting for on-chain confirmation.
                      <br />
                      This may take a few seconds.
                    </p>

                    {/* Determinate progress bar matching simulated tx time */}
                    <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/6">
                      <motion.div
                        className="h-full rounded-full bg-linear-to-r from-purple-500 to-cyan-500"
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2.5, ease: "easeInOut" }}
                      />
                    </div>
                  </motion.div>
                )}

                {/* ---- Confirmed ---- */}
                {isConfirmed && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="flex flex-col items-center gap-4 py-8"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 12,
                      }}
                    >
                      <CheckCircle2 className="h-16 w-16 text-emerald-400" />
                    </motion.div>
                    <h2 className="text-xl font-bold text-white">
                      Transaction Confirmed!
                    </h2>
                    <p className="font-mono text-sm text-white/40">
                      Block #{MOCK_CONFIRMED_BLOCK}
                    </p>
                  </motion.div>
                )}

                {/* ---- Failed ---- */}
                {isFailed && (
                  <motion.div
                    key="failed"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="flex flex-col items-center gap-4 py-8"
                  >
                    <AlertTriangle className="h-16 w-16 text-red-400" />
                    <h2 className="text-xl font-bold text-white">
                      Transaction Failed
                    </h2>
                    <button
                      onClick={cancelTransaction}
                      className="mt-2 rounded-xl border border-white/10 px-6 py-2 text-sm text-white/60 transition-colors hover:bg-white/5"
                    >
                      Dismiss
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
