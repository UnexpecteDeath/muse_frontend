import { createContext, useContext, useState, type ReactNode } from 'react';

import type { SignInPayload } from './api/types';

type PendingSignUp = SignInPayload | null;
const PendingSignUpContext = createContext<
  [PendingSignUp, (credentials: PendingSignUp) => void] | null
>(null);

export function PendingSignUpProvider({ children }: { children: ReactNode }) {
  const state = useState<PendingSignUp>(null);
  return <PendingSignUpContext value={state}>{children}</PendingSignUpContext>;
}

export function usePendingSignUp() {
  const context = useContext(PendingSignUpContext);
  if (!context) throw new Error('PendingSignUpProvider is missing');
  return context;
}
