"use client";

import { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Minimize2 } from "lucide-react";
import { useChatSession } from "./useChatSession";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

export default function ChatWidget() {
  const {
    session,
    toggleChat,
    closeChat,
    sendMessage,
    markFormSubmitted,
    getConversationSummary,
  } = useChatSession();

  const { isOpen, isTyping, leadSubmitted } = session;

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) closeChat();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, closeChat]);

  return (
    <>
      {/* Chat panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            key="chat-panel"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: "spring", stiffness: 340, damping: 30 }}
            role="dialog"
            aria-modal="true"
            aria-label="PFS Connect chat"
            className="fixed bottom-24 right-6 z-50 flex flex-col overflow-hidden rounded-2xl shadow-2xl"
            style={{
              width: "min(440px, calc(100vw - 20px))",
              height: "min(680px, calc(100vh - 100px))",
              background: "var(--color-surface-dark)",
              border: "1px solid var(--color-border-dark)",
              boxShadow:
                "0 32px 80px rgba(0,0,0,0.7), 0 0 0 1px var(--color-border-dark), inset 0 1px 0 rgba(255,255,255,0.04)",
            }}
          >
            {/* Header */}
            <div
              className="flex-shrink-0 flex items-center justify-between px-4 py-3"
              style={{
                background:
                  "linear-gradient(135deg, var(--color-surface-dark) 0%, var(--color-surface-mid) 100%)",
                borderBottom: "1px solid var(--color-border-dark)",
              }}
            >
              <div className="flex items-center gap-3">
                {/* Avatar */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                  style={{
                    background:
                      "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
                    color: "white",
                    fontFamily: "Syne, sans-serif",
                    boxShadow: "0 0 0 2px color-mix(in srgb, var(--color-orange-dark) 24%, transparent)",
                  }}
                >
                  Q
                </div>
                <div>
                  <p
                    className="text-sm font-semibold leading-none"
                    style={{
                      color: "var(--color-text-primary)",
                      fontFamily: "Syne, sans-serif",
                    }}
                  >
                    PFS Connect AI Assistant
                  </p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span
                      className="inline-block w-1.5 h-1.5 rounded-full"
                      style={{
                        background: "var(--color-success-dark)",
                        boxShadow: "none",
                        animation:
                          "pulse 2s cubic-bezier(0.4,0,0.6,1) infinite",
                      }}
                      aria-hidden="true"
                    />
                    <span
                      className="text-xs"
                      style={{
                        color: "var(--color-success-dark)",
                        fontFamily: "DM Sans, sans-serif",
                      }}
                    >
                      Online — typically replies instantly
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={closeChat}
                aria-label="Minimize chat"
                className="p-1.5 rounded-lg transition-colors"
                style={{ color: "color-mix(in srgb, var(--color-text-secondary) 70%, transparent)" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--color-text-primary)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "color-mix(in srgb, var(--color-text-secondary) 70%, transparent)")
                }
              >
                <Minimize2 size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Messages */}
            <ChatMessages
              messages={session.messages}
              isTyping={isTyping}
              leadSubmitted={leadSubmitted}
              sessionId={session.sessionId}
              getConversationSummary={getConversationSummary}
              onMarkFormSubmitted={markFormSubmitted}
            />

            {/* Input */}
            <ChatInput isTyping={isTyping} onSend={sendMessage} />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <motion.button
        onClick={toggleChat}
        aria-label={isOpen ? "Close chat" : "Open chat"}
        aria-expanded={isOpen}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl"
        style={{
          background: isOpen
            ? "var(--color-surface-mid)"
            : "linear-gradient(135deg, var(--color-primary), var(--color-primary-dark))",
          border: isOpen
            ? "2px solid var(--color-border-dark)"
            : "2px solid color-mix(in srgb, var(--color-orange-dark) 24%, transparent)",
          color: "white",
          cursor: "pointer",
        }}
        animate={
          isOpen
            ? { scale: 1 }
            : {
                boxShadow: "0 8px 24px rgba(0,0,0,0.28)",
              }
        }
        transition={
          isOpen
            ? { duration: 0.2 }
            : { duration: 2.2, repeat: Infinity, ease: "easeInOut" }
        }
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.92 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          {isOpen ? (
            <motion.span
              key="x"
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <X size={22} aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="msg"
              initial={{ rotate: 90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.18 }}
            >
              <MessageCircle size={22} aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  );
}
