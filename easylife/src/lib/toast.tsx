"use client";

import { useState, useCallback, createContext, useContext } from "react";

type ToastType = "success" | "error" | "info" | "warning";

interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} });

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = Date.now().toString();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 3500);
  }, []);

  const icons: Record<ToastType, string> = {
    success: "✅",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
  };

  const colors: Record<ToastType, string> = {
    success: "#2a9d8f",
    error: "#e63946",
    warning: "#e67e00",
    info: "#1d3557",
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div style={{
        position: "fixed",
        bottom: "90px",
        left: "50%",
        transform: "translateX(-50%)",
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        zIndex: 9999,
        width: "calc(100% - 2rem)",
        maxWidth: "440px",
        pointerEvents: "none",
      }}>
        {toasts.map(toast => (
          <div
            key={toast.id}
            style={{
              background: "var(--surface)",
              border: `1px solid ${colors[toast.type]}30`,
              borderLeft: `4px solid ${colors[toast.type]}`,
              borderRadius: "var(--radius-sm)",
              padding: "0.75rem 1rem",
              display: "flex",
              alignItems: "center",
              gap: "0.6rem",
              boxShadow: "0 4px 16px rgba(0,0,0,0.12)",
              animation: "toastSlideIn 0.35s cubic-bezier(0.16, 1, 0.3, 1)",
              pointerEvents: "auto",
              fontSize: "0.875rem",
              color: "var(--text)",
              fontFamily: "inherit",
            }}
          >
            <span style={{ fontSize: "1rem", flexShrink: 0 }}>{icons[toast.type]}</span>
            <span style={{ flex: 1, lineHeight: 1.4 }}>{toast.message}</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes toastSlideIn {
          from { opacity: 0; transform: translateY(12px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
