"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { CheckCircle } from "lucide-react";

interface Toast {
  id: number;
  message: string;
}

const ToastContext = createContext<(message: string) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export default function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  }, []);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="fixed bottom-20 right-4 z-[110] space-y-2">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="bg-ink text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 animate-fadeInUp"
          >
            <CheckCircle size={18} className="text-gold shrink-0" />
            <span className="text-sm">{toast.message}</span>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}
