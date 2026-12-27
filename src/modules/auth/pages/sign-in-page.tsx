import Mail from 'lucide-react-native/icons/mail';
import { useController, useForm } from 'react-hook-form';
import { Pressable, StyleSheet, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { AppText, Button, Input } from '@/shared/ui';

import { useSignIn } from '../api/queries';
import type { SignInPayload } from '../api/types';
import { AuthFormLayout } from '../components/auth-form-layout';

export function SignInPage() {
  const { mutate, isPending, error } = useSignIn();
  const { control, handleSubmit, setFocus } = useForm<SignInPayload>({
    defaultValues: { email: '', password: '' },
  });
  const email = useController({
    control,
    name: 'email',
    rules: { required: 'Введите почту' },
  });
  const password = useController({
    control,
    name: 'password',
    rules: { required: 'Введите пароль' },
  });

  const submit = handleSubmit((data) => {
    if (isPending) return;

    mutate(data);
  });

  return (
    <AuthFormLayout mode="sign-in">
      <View style={styles.fields}>
        <Input
          testID="sign-in-email"
          ref={email.field.ref}
          value={email.field.value}
          onChangeText={email.field.onChange}
          onBlur={email.field.onBlur}
          error={email.fieldState.error?.message}
          label="Электронная почта"
          labelPosition="inside"
          placeholder={email.fieldState.invalid ? undefined : 'aisha@example.com'}
          placeholderTextColor={Colors.text}
          keyboardType="email-address"
          autoComplete="email"
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
          submitBehavior="submit"
          onSubmitEditing={() => setFocus('password')}
          endIcon={<Mail aria-hidden size={18} color={Colors.plum} />}
        />
        <Input
          testID="sign-in-password"
          ref={password.field.ref}
          value={password.field.value}
          onChangeText={password.field.onChange}
          onBlur={password.field.onBlur}
          error={password.fieldState.error?.message}
          variant="password"
          label="Пароль"
          labelPosition="inside"
          placeholder={password.fieldState.invalid ? undefined : '••••••••••••'}
          placeholderTextColor={Colors.text}
          autoComplete="current-password"
          returnKeyType="go"
          onSubmitEditing={() => submit()}
        />
        {error && (
          <AppText variant="secondary" color="error" accessibilityRole="alert">
            {error.message}
          </AppText>
        )}
      </View>

      <Pressable accessibilityRole="button" hitSlop={10} style={styles.forgot}>
        <AppText variant="input" color="plum" style={styles.link}>
          Забыли пароль?
        </AppText>
      </Pressable>
      <Button
        testID="sign-in-submit"
        style={styles.submit}
        variant={isPending ? 'loading' : 'default'}
        onPress={() => submit()}>
        {isPending ? 'Входим…' : 'Войти'}
      </Button>
    </AuthFormLayout>
  );
}

const styles = StyleSheet.create({
  fields: { gap: 12 },
  forgot: { alignSelf: 'flex-end', marginVertical: 20 },
  link: { fontWeight: '600' },
  submit: { maxWidth: '100%' },
});
