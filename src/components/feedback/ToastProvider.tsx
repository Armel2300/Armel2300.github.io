import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Check, Info, TriangleExclamationPoint, X } from 'lucide-react';
import { useCallback, useMemo, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { cn } from '@/lib/cn';
import {
  ToastContext,
  type ToastInput,
  type ToastVariant,
  type ToastContextValue,
} from './toast-context';

interface ToastItem extends ToastInput {
  id: string;
}

let toastCounter = 0;

function nextToastId(): string {
  toastCounter += 1;
  return `toast-${String(toastCounter)}`;
}

const variantIcons = {
  success: Check,
  info: Info,
  error: TriangleExclamationPoint,
} as const;

const variantStyles: Record<ToastVariant, string> = {
  success: 'border-accent-border text-accent',
  info: 'border-accent-border text-accent',
  error: 'border-border-strong text-text',
};

function ToastCard({
  toast,
  onDismiss,
  closeLabel,
}: {
  toast: ToastItem;
  onDismiss: (id: string) => void;
  closeLabel: string;
}) {
  const reduceMotion = useReducedMotion();
  const variant = toast.variant ?? 'info';
  const VariantIcon = variantIcons[variant];

  return (
    <motion.div
      layout
      role={variant === 'error' ? 'alert' : 'status'}
      aria-atomic="true"
      initial={reduceMotion ? false : { opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, x: 24 }}
      transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.2, 0.8, 0.2, 1] }}
      className={cn(
        'pointer-events-auto flex items-start gap-3 rounded-md border bg-surface p-4 shadow-soft',
        variantStyles[variant],
      )}
    >
      <VariantIcon className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-text">{toast.title}</p>
        {toast.description ? (
          <p className="mt-1 text-sm text-text-muted">{toast.description}</p>
        ) : null}
      </div>
      <button
        type="button"
        onClick={() => {
          onDismiss(toast.id);
        }}
        aria-label={closeLabel}
        className="grid h-11 w-11 shrink-0 place-items-center rounded-sm text-text-muted transition-brand hover:bg-surface-elevated hover:text-text"
      >
        <X className="h-4 w-4" aria-hidden="true" />
      </button>
    </motion.div>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const { t } = useTranslation();
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const notify = useCallback((toast: ToastInput) => {
    setToasts((current) => [...current, { ...toast, id: nextToastId() }]);
  }, []);

  const value = useMemo<ToastContextValue>(() => ({ notify, dismiss }), [notify, dismiss]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <section
        aria-label={t('a11y.notifications')}
        aria-live="polite"
        aria-relevant="additions text"
        className="pointer-events-none fixed top-[calc(var(--header-height)+1rem)] right-4 z-[70] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2"
      >
        <AnimatePresence initial={false}>
          {toasts.map((toast) => (
            <ToastCard
              key={toast.id}
              toast={toast}
              onDismiss={dismiss}
              closeLabel={t('a11y.dismissNotification')}
            />
          ))}
        </AnimatePresence>
      </section>
    </ToastContext.Provider>
  );
}
