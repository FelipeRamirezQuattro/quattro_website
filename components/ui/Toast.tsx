"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, XCircle, X } from "lucide-react";

export type ToastType = "success" | "error";

interface ToastProps {
  message: string;
  type: ToastType;
  onDismiss: () => void;
}

export default function Toast({ message, type, onDismiss }: ToastProps) {
  const isSuccess = type === "success";
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 40, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className={`
          fixed bottom-6 right-6 z-[100] flex items-center gap-3
          px-5 py-4 rounded-2xl shadow-2xl max-w-sm
          ${
            isSuccess
              ? "bg-pfs-surface-mid/95 border border-pfs-success-dark/30 text-pfs-success-dark"
              : "bg-pfs-surface-mid/95 border border-pfs-red-dark/30 text-pfs-error-dark"
          }
        `}
        style={{ backdropFilter: "blur(12px)" }}
      >
        {isSuccess ? (
          <CheckCircle size={20} className="text-pfs-success-dark shrink-0" />
        ) : (
          <XCircle size={20} className="text-pfs-error-dark shrink-0" />
        )}
        <p className="text-sm font-body">{message}</p>
        <button
          onClick={onDismiss}
          className="ml-auto text-current/60 hover:text-current transition-colors"
          aria-label="Dismiss"
        >
          <X size={16} />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
