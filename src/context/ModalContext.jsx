import { createContext, useCallback, useContext, useMemo, useState } from 'react';

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const [content, setContent] = useState(null);

  const open = useCallback((node) => setContent(node), []);
  const close = useCallback(() => setContent(null), []);
  const value = useMemo(() => ({ open, close }), [open, close]);

  return (
    <ModalContext.Provider value={value}>
      {children}

      {content && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="animate-fade-in relative w-full max-w-md rounded-2xl border border-royal-gold/60 bg-royal-cream p-6 shadow-xl sm:p-8">
            <button
              type="button"
              onClick={close}
              aria-label="Close"
              className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full bg-royal-creamDark text-royal-charcoal transition hover:bg-royal-burgundy hover:text-white"
            >
              <i className="fa-solid fa-xmark" />
            </button>
            {content}
          </div>
        </div>
      )}
    </ModalContext.Provider>
  );
}

export function useModal() {
  const ctx = useContext(ModalContext);
  if (!ctx) throw new Error('useModal must be used inside ModalProvider');
  return ctx;
}