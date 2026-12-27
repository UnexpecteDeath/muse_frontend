import { Image } from 'expo-image';

import { Button, type ButtonProps } from '@/shared/ui';

type AppleSignInButtonProps = Pick<ButtonProps, 'onPress' | 'disabled'> & {
  label?: string;
};

export function AppleSignInButton({ label = 'Войти с Apple', ...props }: AppleSignInButtonProps) {
  return (
    <Button
      {...props}
      variant="black"
      style={{ maxWidth: '100%' }}
      startIcon={<Image source={require('../assets/apple.svg')} style={{ width: 22, height: 22 }} />}>
      {label}
    </Button>
  );
}
