import { Redirect } from 'expo-router';
import Mail from 'lucide-react-native/icons/mail';
import { useEffect, useState } from 'react';
import { Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { Colors, Radii } from '@/constants/theme';
import { AppText, Button } from '@/shared/ui';

import { ApiError } from '../api';
import { useResendCode, useVerifyCode } from '../api/queries';
import type { SignInPayload } from '../api/types';
import { AuthFormLayout } from '../components/auth-form-layout';
import { usePendingSignUp } from '../pending-sign-up';

const CODE_LENGTH = 6;
const RESEND_DELAY = 120;

export function VerifyEmailPage() {
  const [pending, setPending] = usePendingSignUp();
  const [credentials] = useState(pending);
  useEffect(() => {
    setPending(null);
  }, [setPending]);

  if (!credentials) return <Redirect href="/sign-up" />;
  return <VerifyEmailForm credentials={credentials} />;
}

function VerifyEmailForm({ credentials }: { credentials: SignInPayload }) {
  const verify = useVerifyCode();
  const resend = useResendCode();
  const [code, setCode] = useState('');
  const [focused, setFocused] = useState(false);
  const [retryAt, setRetryAt] = useState(() => Date.now() + RESEND_DELAY * 1000);
  const [seconds, setSeconds] = useState(RESEND_DELAY);
  const busy = verify.isPending || resend.isPending;
  const error = verify.error ?? resend.error;
  const blocked = seconds > 0 && error instanceof ApiError && error.code === 'too_many_attempts';
  const confirmDisabled = code.length !== CODE_LENGTH || resend.isPending || blocked;
  const time = [Math.floor(seconds / 60), seconds % 60]
    .map((part) => String(part).padStart(2, '0')).join(':');

  useEffect(() => {
    const timer = setInterval(() => {
      const left = Math.max(0, Math.ceil((retryAt - Date.now()) / 1000));
      setSeconds(left);
      if (!left) clearInterval(timer);
    }, 1000);
    return () => clearInterval(timer);
  }, [retryAt]);

  function startCountdown(delay: number) {
    setRetryAt(Date.now() + delay * 1000);
    setSeconds(delay);
  }

  function handleRetryAfter(error: Error) {
    if (error instanceof ApiError && error.status === 429 && error.retryAfter > 0) {
      startCountdown(error.retryAfter);
    }
  }

  function submit() {
    if (confirmDisabled || verify.isPending) return;
    resend.reset();
    verify.mutate({ ...credentials, code }, { onError: handleRetryAfter });
  }

  function requestCode() {
    if (seconds > 0 || busy) return;
    verify.reset();
    resend.mutate(credentials.email, {
      onSuccess: () => {
        setCode('');
        startCountdown(RESEND_DELAY);
      },
      onError: handleRetryAfter,
    });
  }

  return (
    <AuthFormLayout mode="verify-email">
      <AppText color="plum" style={styles.instruction}>
        Введи шестизначный код из письма.
      </AppText>
      <View style={styles.email}>
        <Mail aria-hidden size={20} color={Colors.plum} />
        <AppText variant="input" style={styles.address}>
          {credentials.email}
        </AppText>
      </View>

      <View style={styles.code}>
        {Array.from({ length: CODE_LENGTH }, (_, index) => (
          <View
            key={index}
            aria-hidden
            style={[
              styles.digit,
              focused && index === Math.min(code.length, CODE_LENGTH - 1) && styles.highlighted,
            ]}>
            <AppText variant="cardTitle" color="plum" style={styles.number}>
              {code[index]}
            </AppText>
          </View>
        ))}
        <TextInput
          testID="verify-email-code"
          accessibilityLabel="Шестизначный код из письма"
          inputMode="numeric"
          autoComplete={Platform.OS === 'android' ? 'sms-otp' : 'one-time-code'}
          value={code}
          editable={!busy && !blocked}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChangeText={(text) => {
            setCode(text.replace(/\D/g, '').slice(0, CODE_LENGTH));
            if (verify.error) verify.reset();
            if (resend.error) resend.reset();
          }}
          onSubmitEditing={submit}
          caretHidden
          underlineColorAndroid="transparent"
          style={styles.input}
        />
      </View>
      {error && (
        <AppText variant="secondary" color="error" accessibilityRole="alert" style={styles.error}>
          {error.message}
        </AppText>
      )}
      <Pressable
        testID="verify-email-resend"
        accessibilityRole="button"
        disabled={seconds > 0 || busy}
        onPress={requestCode}>
        <AppText variant="secondary" color="plum" style={styles.resend}>
          {resend.isPending ? 'Отправляем код…' : 'Отправить код повторно'}
          {seconds > 0 && ` через ${time}`}
        </AppText>
      </Pressable>
      <Button
        testID="verify-email-submit"
        disabled={confirmDisabled}
        variant={verify.isPending ? 'loading' : 'default'}
        labelColor={confirmDisabled ? 'textSecondary' : undefined}
        style={[styles.confirm, confirmDisabled && styles.disabled]}
        onPress={submit}>
        {verify.isPending ? 'Проверяем…' : 'Подтвердить'}
      </Button>
    </AuthFormLayout>
  );
}

const styles = StyleSheet.create({
  instruction: { fontSize: 16, lineHeight: 20 },
  email: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 52,
    marginTop: 10,
    paddingHorizontal: 16,
    borderRadius: 22,
    backgroundColor: Colors.surface,
  },
  address: { flexShrink: 1, fontWeight: '500' },
  code: { flexDirection: 'row', gap: 8, marginTop: 32 },
  digit: {
    flex: 1,
    minWidth: 0,
    height: 62,
    padding: 0,
    borderWidth: 1.5,
    borderColor: 'transparent',
    borderRadius: Radii.xs,
    backgroundColor: Colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
  },
  number: { fontSize: 24, includeFontPadding: false },
  input: { ...StyleSheet.absoluteFill, color: 'transparent', outlineWidth: 0 },
  highlighted: { borderColor: Colors.plum },
  error: { textAlign: 'center', marginTop: 12 },
  resend: { textAlign: 'center', marginVertical: 12, fontWeight: '500' },
  confirm: { maxWidth: '100%', height: 50 },
  disabled: { backgroundColor: `${Colors.surface}66` },
});
