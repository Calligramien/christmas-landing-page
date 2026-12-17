import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

/**
 * Lets any "Give this voucher" button ask the checkout to load and come into view,
 * without the buttons and the checkout knowing about each other.
 */
type CheckoutContextValue = {
  /** Becomes true the first time the checkout is needed; the Acuity frame loads from then on. */
  isRequested: boolean;
  requestCheckout: () => void;
  /** How many times a button asked to go to the checkout (used to scroll on each click). */
  focusRequests: number;
  goToCheckout: () => void;
};

const CheckoutContext = createContext<CheckoutContextValue | null>(null);

export function CheckoutProvider({ children }: { children: ReactNode }) {
  const [isRequested, setRequested] = useState(false);
  const [focusRequests, setFocusRequests] = useState(0);

  const requestCheckout = useCallback(() => setRequested(true), []);
  const goToCheckout = useCallback(() => {
    setRequested(true);
    setFocusRequests((count) => count + 1);
  }, []);

  const value = useMemo(
    () => ({ isRequested, requestCheckout, focusRequests, goToCheckout }),
    [isRequested, requestCheckout, focusRequests, goToCheckout],
  );
  return <CheckoutContext.Provider value={value}>{children}</CheckoutContext.Provider>;
}

export function useCheckout(): CheckoutContextValue {
  const context = useContext(CheckoutContext);
  if (!context) throw new Error('useCheckout must be used inside <CheckoutProvider>.');
  return context;
}
