import { queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { AppState } from 'react-native';

import { checkSession, resendCode, signIn, signUp, verifyCode } from './index';

const sessionQuery = queryOptions({
  queryKey: ['auth', 'session'],
  queryFn: checkSession,
  retry: false,
  networkMode: 'always',
});

export function useSession() {
  const session = useQuery(sessionQuery);
  const { data, refetch } = session;

  useEffect(() => {
    if (!data) return;

    let backgrounded = AppState.currentState === 'background';
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'background') backgrounded = true;
      if (state === 'active' && backgrounded) {
        backgrounded = false;
        void refetch();
      }
    });
    return () => subscription.remove();
  }, [data, refetch]);

  return session;
}

function useConfirmSession() {
  const client = useQueryClient();
  return async () => {
    const authenticated = await client.fetchQuery(sessionQuery);
    if (!authenticated) {
      throw new Error('Не удалось подтвердить сессию. Попробуй войти снова.');
    }
  };
}

export function useSignIn() {
  const confirmSession = useConfirmSession();
  return useMutation({
    mutationFn: signIn,
    mutationKey: ['signIn'],
    gcTime: 0,
    onSuccess: confirmSession,
  });
}

export function useSignUp() {
  return useMutation({
    mutationFn: signUp,
    mutationKey: ['signUp'],
    gcTime: 0,
  });
}

export function useVerifyCode() {
  const confirmSession = useConfirmSession();
  return useMutation({
    mutationFn: verifyCode,
    mutationKey: ['verifyCode'],
    gcTime: 0,
    onSuccess: confirmSession,
  });
}

export function useResendCode() {
  return useMutation({
    mutationFn: resendCode,
    mutationKey: ['resendCode'],
    gcTime: 0,
  });
}
