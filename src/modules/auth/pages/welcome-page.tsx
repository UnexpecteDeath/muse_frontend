import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Colors, Gradients } from '@/constants/theme';
import { AppText, Button } from '@/shared/ui';

import { AppleSignInButton } from '../components/apple-sign-in-button';
import { WelcomePreview } from '../components/welcome-preview';

export function WelcomePage() {
  return (
    <SafeAreaView style={styles.page} edges={{ top: 'maximum', bottom: 'maximum' }}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        alwaysBounceVertical={false}>
        <Image
          source={require('@/assets/images/splash-icon.png')}
          accessibilityLabel="Muse"
          contentFit="cover"
          contentPosition={{ top: '62%' }}
          style={styles.logo}
        />

        <WelcomePreview />

        <View style={styles.footer}>
          <View style={styles.intro}>
            <AppText variant="largeTitle" accessibilityRole="header" style={styles.title}>
              Всё для твоего контента
            </AppText>
            <AppText color="plum" style={styles.description}>
              Планируй, создавай и сохраняй идеи в одном пространстве.
            </AppText>
          </View>

          <View style={styles.actions}>
            <Link href="/sign-in" asChild>
              <Button testID="welcome-sign-in" style={styles.action}>Войти</Button>
            </Link>
            <Link href="/sign-up" asChild>
              <Button testID="welcome-sign-up" variant="white" style={styles.action}>
                Создать аккаунт
              </Button>
            </Link>
            <AppleSignInButton />
          </View>
        </View>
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
    paddingTop: 8,
    gap: 24,
  },
  logo: { alignSelf: 'center', width: 94, height: 34, marginBottom: 8 },
  footer: { gap: 24 },
  intro: { alignItems: 'center', gap: 10 },
  title: { fontSize: 28, lineHeight: 34, letterSpacing: -0.5, textAlign: 'center' },
  description: { maxWidth: 324, fontSize: 16, lineHeight: 19, textAlign: 'center' },
  actions: { gap: 14 },
  action: { maxWidth: '100%' },
});
