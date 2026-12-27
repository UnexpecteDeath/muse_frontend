import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { DefaultTheme, ThemeProvider } from 'expo-router';
import { Stack } from 'expo-router/stack';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Colors, Gradients } from '@/constants/theme';
import { useSession } from '@/modules/auth/api/queries';
import { PendingSignUpProvider } from '@/modules/auth/pending-sign-up';
import { AppText, Button } from '@/shared/ui';
import { LaunchSplash } from '@/shared/ui/launch-splash';

void SplashScreen.preventAutoHideAsync();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    primary: Colors.plum,
    background: Colors.background,
    card: Colors.surface,
    text: Colors.text,
    border: Colors.divider,
    notification: Colors.error,
  },
};

export default function RootLayout() {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider value={navigationTheme}>
        <StatusBar style="dark" />
        <SessionNavigator />
      </ThemeProvider>
    </QueryClientProvider>
  );
}

function SessionNavigator() {
  const { data: authenticated, isFetched, isFetching, refetch } = useSession();

  if (!isFetched) return null;

  return (
    <>
      {authenticated === undefined ? (
        <View style={styles.retry}>
          <AppText variant="sectionTitle" accessibilityRole="alert">
            Не удалось проверить сессию
          </AppText>
          <Button
            testID="session-retry"
            variant={isFetching ? 'loading' : 'default'}
            onPress={() => void refetch()}>
            {isFetching ? 'Проверяем…' : 'Повторить'}
          </Button>
        </View>
      ) : (
        <PendingSignUpProvider>
          <Stack screenOptions={{ headerShown: false }}>
            <Stack.Protected guard={authenticated} redirectTo="welcome">
              <Stack.Screen name="(tabs)" />
            </Stack.Protected>
            <Stack.Protected guard={!authenticated} redirectTo="(tabs)">
              <Stack.Screen name="welcome" />
              <Stack.Screen name="sign-in" />
              <Stack.Screen name="sign-up" />
              <Stack.Screen name="verify-email" />
            </Stack.Protected>
          </Stack>
        </PendingSignUpProvider>
      )}
      <LaunchSplash />
    </>
  );
}

const styles = StyleSheet.create({
  retry: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
    padding: 20,
    backgroundColor: Colors.lavender,
    backgroundImage: Gradients.lavender,
  },
});
