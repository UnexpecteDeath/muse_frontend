import { useRouter } from 'expo-router';
import Mail from 'lucide-react-native/icons/mail';
import { useMemo } from 'react';
import { useController, useForm } from 'react-hook-form';
import { StyleSheet, View } from 'react-native';

import { Colors, Radii } from '@/constants/theme';
import { AppText, Button, Input } from '@/shared/ui';

import { useSignUp } from '../api/queries';
import type { SignUpPayload } from '../api/types';
import { AuthFormLayout } from '../components/auth-form-layout';
import { usePendingSignUp } from '../pending-sign-up';

type formType = SignUpPayload & {
  repeat_password: string;
}

export function SignUpPage() {
  const router = useRouter();
  const [, setPendingSignUp] = usePendingSignUp();
  const { mutate, isPending, error, reset } = useSignUp();
  const { control, handleSubmit, setFocus } = useForm<formType>({
    defaultValues: { email: '', password: '', first_name: '', repeat_password: '' },
  });

  const email = useController({
    control,
    name: "email",
    rules: { required: "Введите почту" },
  });

  const password = useController({
    control,
    name: "password",
    rules: {
      required: "Введите пароль",
      minLength: {
        value: 8,
        message: 'Минимум 8 символов',
      },
      validate: {
        hasNumber: (value) =>
            /\d/.test(value) || 'Добавьте хотя бы одну цифру',

        hasSpecial: (value) =>
            /[\p{P}\p{S}]/u.test(value) ||
            'Добавьте хотя бы один специальный символ',
      },
      deps: ["repeat_password"],
    },
  })

  const repeatPassword = useController({
    control,
    name: "repeat_password",
    rules: {
      required: "Повторите пароль",
      validate: (value, formValues) =>
          value === formValues.password || "Пароли не совпадают",
    },
  })

  const firstName = useController({
    control,
    name: "first_name",
    rules: { required: "Введите имя" },
  })

  const strength = useMemo(() => {
    const pass = password.field.value
    const hasNumber = /\d/.test(pass);
    const hasSpecial = /[\p{P}\p{S}]/u.test(pass);
    const hasMinLength = pass.length >= 8;
    const hasCaps = pass.toLowerCase() !== pass
    let strengthInt = 0
    if (hasMinLength) {
      ++strengthInt
    }
    if (hasNumber) {
      ++strengthInt
    }
    if (hasSpecial) {
      ++strengthInt
    }
    if (hasCaps) {
      ++strengthInt
    }
    return strengthInt
  },[password])

  const submit = handleSubmit(({ first_name, email, password }) => {
    if (isPending) return;

    mutate(
      { first_name, email: email.trim(), password },
      {
        onSuccess: (_, submitted) => {
          setPendingSignUp({ email: submitted.email, password: submitted.password });
          reset();
          router.push('/verify-email');
        },
      },
    );
  });

  return (
    <AuthFormLayout mode="sign-up">
      <View style={styles.fields}>
        <Input
          testID="sign-up-name"
          editable={!isPending}
          ref={firstName.field.ref}
          value={firstName.field.value}
          onChangeText={firstName.field.onChange}
          onBlur={firstName.field.onBlur}
          error={firstName.fieldState.error?.message}
          label="Имя"
          labelPosition="inside"
          placeholder="Аиша"
          placeholderTextColor={Colors.text}
          autoComplete="given-name"
          autoCapitalize="words"
          onSubmitEditing={() => setFocus("email")}
        />
        <Input
          testID="sign-up-email"
          editable={!isPending}
          ref={email.field.ref}
          value={email.field.value}
          onChangeText={email.field.onChange}
          onBlur={email.field.onBlur}
          error={email.fieldState.error?.message}
          label="Электронная почта"
          labelPosition="inside"
          placeholder="aisha@example.com"
          placeholderTextColor={Colors.text}
          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          endIcon={<Mail aria-hidden size={18} color={Colors.plum} />}
          onSubmitEditing={() => setFocus("password")}
        />
        <Input
          testID="sign-up-password"
          editable={!isPending}
          ref={password.field.ref}
          value={password.field.value}
          onChangeText={password.field.onChange}
          onBlur={password.field.onBlur}
          error={password.fieldState.error?.message}
          variant="password"
          label="Пароль"
          labelPosition="inside"
          placeholder="••••••••••••"
          placeholderTextColor={Colors.text}
          autoComplete="new-password"
          onSubmitEditing={() => setFocus("repeat_password")}
        />
        <View style={styles.strength} aria-hidden>
          {[1,2,3,4].map(item => {
            return <View style={strength >= item ? styles.active_segment : styles.segment}  key={item}/>
          })}
          <AppText variant="caption" color="plum">Надёжный</AppText>
        </View>
        <Input
          testID="sign-up-repeat-password"
          editable={!isPending}
          ref={repeatPassword.field.ref}
          value={repeatPassword.field.value}
          onChangeText={repeatPassword.field.onChange}
          onBlur={repeatPassword.field.onBlur}
          error={repeatPassword.fieldState.error?.message}
          variant="password"
          label="Повтори пароль"
          labelPosition="inside"
          placeholder="••••••••••••"
          placeholderTextColor={Colors.text}
          autoComplete="new-password"
          onSubmitEditing={()=>submit()}
        />
        {error && (
          <AppText variant="secondary" color="error" accessibilityRole="alert">
            {error.message}
          </AppText>
        )}
        <Button
          testID="sign-up-submit"
          style={styles.submit}
          variant={isPending ? 'loading' : 'default'}
          onPress={() => submit()}>
          {isPending ? 'Создаём аккаунт…' : 'Создать аккаунт'}
        </Button>
      </View>
    </AuthFormLayout>
  );
}

const styles = StyleSheet.create({
  fields: { gap: 9 },
  strength: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  active_segment: { flex: 1, height: 5, borderRadius: Radii.pill, backgroundColor: Colors.accent },
  segment: { flex: 1, height: 5, borderRadius: Radii.pill, backgroundColor: Colors.caption },
  submit: { maxWidth: '100%' },
});
