import type {
  ResponseError,
  SignInPayload,
  SignInResponse,
  SignUpPayload,
  VerifyCodePayload,
  VerifyCodeResponse
} from './types';

const API_URL = process.env.EXPO_PUBLIC_API_URL?.replace(/\/+$/, '');

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly retryAfter: number;

  constructor(status: number, body: ResponseError, retryAfter = 0) {
    super(body.error);
    this.name = 'ApiError';
    this.status = status;
    this.code = body.code;
    this.retryAfter = retryAfter;
  }
}

export async function checkSession(): Promise<boolean> {
  if (!API_URL) throw new Error('Не задан EXPO_PUBLIC_API_URL');

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 10_000);
  try {
    // The projects endpoint runs SessionMiddleware. Only its status is needed here.
    const response = await fetch(`${API_URL}/projects`, {
      credentials: 'include',
      headers: { 'Cache-Control': 'no-cache' },
      signal: controller.signal,
    });

    if (response.status === 401) return false;
    if (response.status === 200 && response.headers.get('content-type')?.includes('application/json')) {
      return true;
    }
    throw new Error('Не удалось проверить сессию');
  } finally {
    clearTimeout(timeout);
  }
}

async function postAuth(path: string, payload: object, failure: string) {
  if (!API_URL) {
    throw new Error('Не задан EXPO_PUBLIC_API_URL');
  }

  const response = await fetch(`${API_URL}/auth/${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });

  if (response.status === 204) return null;

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    throw new ApiError(response.status, {
      code: data?.code ?? 'http_error',
      error: data?.error || `${failure} (HTTP ${response.status})`,
    }, Number(response.headers.get('Retry-After')) || 0);
  }
  return data;
}

function readUser(data: unknown): SignInResponse {
  if (
    !data || typeof data !== 'object' ||
    !('id' in data) || typeof data.id !== 'string' ||
    !('name' in data) || typeof data.name !== 'string' ||
    !('email' in data) || typeof data.email !== 'string'
  ) {
    throw new Error('Некорректный ответ сервера');
  }
  return { id: data.id, name: data.name, email: data.email };
}

export async function signIn(payload: SignInPayload): Promise<SignInResponse> {
  return readUser(await postAuth('sign-in', payload, 'Ошибка входа'));
}

export async function signUp(payload: SignUpPayload) {
  await postAuth('sign-up', payload, 'Ошибка регистрации');
}

export async function verifyCode(payload: VerifyCodePayload): Promise<VerifyCodeResponse> {
  return readUser(await postAuth('verify-code', payload, 'Ошибка проверки кода'));
}

export async function resendCode(email: string) {
  await postAuth('resend-code', { email }, 'Ошибка отправки кода');
}
