import { Link, router } from 'expo-router';
import ChevronLeft from 'lucide-react-native/icons/chevron-left';
import type { ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Gradients, Radii } from '@/constants/theme';
import { AppText } from '@/shared/ui';

import { AppleSignInButton } from './apple-sign-in-button';

const titles = {
  'sign-in': 'С возвращением',
  'sign-up': 'Создать аккаунт',
  'verify-email': 'Подтверди почту',
} as const;

type AuthFormLayoutProps = {
  mode: keyof typeof titles;
  children: ReactNode;
};

export function AuthFormLayout({ mode, children }: AuthFormLayoutProps) {
  const signingUp = mode === 'sign-up';
  const showAccountOptions = mode !== 'verify-email';

  return (
    <SafeAreaView style={styles.page} edges={{ top: 'maximum', bottom: 'maximum' }}>
      <ScrollView
        automaticallyAdjustKeyboardInsets
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}
        contentContainerStyle={styles.content}>
        <View>
          <Pressable
            testID={`${mode}-back`}
            accessibilityRole="button"
            accessibilityLabel="Назад"
            onPress={() => (router.canGoBack() ? router.back() : router.replace('/welcome'))}
            style={styles.back}>
            <ChevronLeft size={20} color={Colors.plum} />
          </Pressable>
          <AppText
            accessibilityRole="header"
            variant="largeTitle"
            style={[styles.title, mode !== 'sign-in' && styles.compactTitle]}>
            {titles[mode]}
          </AppText>

          {children}

          {showAccountOptions && (
            <>
              <View style={[styles.separator, signingUp && styles.compactSeparator]}>
                <View style={styles.line} />
                <AppText variant="caption" color="plum">или</AppText>
                <View style={styles.line} />
              </View>
              <AppleSignInButton label={signingUp ? 'Создать аккаунт с Apple' : 'Войти с Apple'} />
            </>
          )}
        </View>

        {showAccountOptions && (
          <View style={styles.footer}>
            <AppText variant="secondary" color="plum">
              {signingUp ? 'Уже есть аккаунт?' : 'Нет аккаунта?'}
            </AppText>
            <Link href={signingUp ? '/sign-in' : '/sign-up'} dismissTo={signingUp} asChild>
              <Pressable testID={`${mode}-switch`} hitSlop={10}>
                <AppText variant="secondary" color="plum" style={styles.link}>
                  {signingUp ? 'Войти' : 'Создать аккаунт'}
                </AppText>
              </Pressable>
            </Link>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    paddingVertical: 20,
    backgroundColor: Colors.lavender,
    backgroundImage: Gradients.lavender,
  },
  content: {
    flexGrow: 1,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 9,
    paddingBottom: 12,
    gap: 32,
  },
  back: {
    width: 44,
    height: 44,
    borderRadius: Radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: `${Colors.surface}59`,
  },
  title: { marginTop: 14, marginBottom: 28, lineHeight: 38, letterSpacing: -0.5 },
  compactTitle: { marginBottom: 10 },
  separator: { flexDirection: 'row', alignItems: 'center', gap: 10, marginVertical: 13 },
  compactSeparator: { marginVertical: 10 },
  line: { flex: 1, height: 1, backgroundColor: Colors.lavenderSoft },
  footer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  link: { fontWeight: '600' },
});
