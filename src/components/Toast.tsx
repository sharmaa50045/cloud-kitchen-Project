import { Check } from 'lucide-react';

interface ToastProps {
  message: string | null;
}

export function Toast({ message }: ToastProps) {
  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 left-1/2 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-2 rounded-lg bg-[#1C1612] px-4 py-2.5 text-sm font-medium text-[#FBF7F2] shadow-lg animate-fade-up md:bottom-8"
    >
      <Check className="h-4 w-4 shrink-0 text-[#FDBA74]" />
      <span className="truncate">{message}</span>
    </div>
  );
}
