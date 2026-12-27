import Eye from 'lucide-react-native/icons/eye';
import EyeOff from 'lucide-react-native/icons/eye-off';
import Search from 'lucide-react-native/icons/search';
import X from 'lucide-react-native/icons/x';
import {
  useImperativeHandle,
  useRef,
  useState,
  type ComponentPropsWithRef,
  type ComponentRef,
  type ReactNode,
} from 'react';
import { Pressable, StyleSheet, TextInput, View, type StyleProp, type ViewStyle } from 'react-native';

import { Colors, Radii, Typography } from '@/constants/theme';

import { AppText } from './app-text';
import { Spinner } from './spinner';

export type InputVariant = 'text' | 'description' | 'search' | 'password';

export type InputProps = Omit<ComponentPropsWithRef<typeof TextInput>, 'children' | 'multiline'> & {
  variant?: InputVariant;
  label?: string;
  labelPosition?: 'above' | 'inside';
  endIcon?: ReactNode;
  disabled?: boolean;
  loading?: boolean;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export function Input({
  ref,
  variant = 'text',
  label,
  labelPosition = 'above',
  endIcon,
  disabled = false,
  loading = false,
  error,
  value,
  defaultValue = '',
  onChangeText,
  onFocus,
  onBlur,
  editable = true,
  readOnly,
  accessibilityState,
  style,
  containerStyle,
  testID,
  ...props
}: InputProps) {
  const [localText, setLocalText] = useState(defaultValue);
  const [focused, setFocused] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [passwordVisible, setPasswordVisible] = useState(false);
  const text = value ?? localText;
  const inside = !!label && labelPosition === 'inside';
  const password = variant === 'password';
  const VisibilityIcon = passwordVisible ? Eye : EyeOff;
  const search = variant === 'search';
  const description = variant === 'description';
  const inactive = disabled || !editable || readOnly === true;
  const blocked = inactive || loading;
  const canClear = search && text.length > 0 && !blocked;
  const outlined = !!error || (focused && !blocked);
  const inputRef = useRef<ComponentRef<typeof TextInput>>(null);
  useImperativeHandle(ref, () => inputRef.current!, [description]);

  function changeText(next: string) {
    if (value === undefined) setLocalText(next);
    onChangeText?.(next);
  }

  return (
    <View style={[styles.container, containerStyle]}>
      {label && !inside && (
        <AppText variant="secondary" style={styles.label}>
          {label}
        </AppText>
      )}
      <Pressable
        accessible={false}
        focusable={false}
        disabled={blocked}
        onPress={() => inputRef.current?.focus()}
        onTouchStart={() => setPressed(true)}
        onTouchEnd={() => setPressed(false)}
        onTouchCancel={() => setPressed(false)}
        style={[
          styles.field,
          inside && styles.insideField,
          !!text && !inside && !outlined && !blocked && styles.filled,
          pressed && !blocked && !error && styles.pressed,
          inactive && styles.disabled,
        ]}>
        {inside && (
          <AppText variant="caption" color="textSecondary" style={styles.insideLabel}>
            {label}
          </AppText>
        )}
        <View style={[styles.row, description && styles.description]}>
          {search && <Search aria-hidden size={18} color={Colors.textSecondary} />}
          <TextInput
            ref={inputRef}
            testID={testID}
            accessibilityLabel={label}
            accessibilityHint={error}
            inputMode={search ? 'search' : undefined}
            returnKeyType={search ? 'search' : undefined}
            autoCapitalize={password ? 'none' : undefined}
            autoCorrect={password ? false : undefined}
            selectionColor={Colors.plum}
            placeholderTextColor={error ? Colors.error : inactive ? Colors.text : Colors.caption}
            underlineColorAndroid="transparent"
            {...props}
            secureTextEntry={password ? !passwordVisible : props.secureTextEntry}
            accessibilityState={{ ...accessibilityState, disabled: blocked, busy: loading }}
            editable={!blocked}
            multiline={description}
            value={text}
            onChangeText={changeText}
            onFocus={(event) => {
              setFocused(true);
              onFocus?.(event);
            }}
            onBlur={(event) => {
              setFocused(false);
              onBlur?.(event);
            }}
            style={[
              styles.input,
              inside && styles.insideText,
              !canClear && !loading && styles.expand,
              !!error && styles.errorText,
              style,
            ]}
          />
          {canClear && (
            <Pressable
              testID={testID && `${testID}-clear`}
              accessibilityRole="button"
              accessibilityLabel="Очистить поиск"
              hitSlop={{ top: 14, bottom: 14, left: 8, right: 14 }}
              onPress={() => {
                changeText('');
                inputRef.current?.focus();
              }}>
              <X size={16} color={Colors.plum} strokeWidth={2.5} />
            </Pressable>
          )}
          {password && !loading && (
            <Pressable
              testID={testID && `${testID}-visibility`}
              accessibilityRole="button"
              accessibilityLabel={passwordVisible ? 'Скрыть пароль' : 'Показать пароль'}
              disabled={blocked}
              hitSlop={13}
              onPress={() => setPasswordVisible((visible) => !visible)}>
              <VisibilityIcon size={18} color={Colors.plum} />
            </Pressable>
          )}
          {!password && !canClear && !loading && endIcon}
          {loading && <Spinner color={Colors.plum} />}
        </View>
        {outlined && (
          <View pointerEvents="none" style={[styles.outline, !!error && styles.errorOutline]} />
        )}
      </Pressable>
      {error && (
        <AppText variant="caption" color="error" accessibilityLiveRegion="polite">
          {error}
        </AppText>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 8 },
  label: { fontWeight: '600' },
  field: {
    padding: 14,
    borderRadius: Radii.sm,
    backgroundColor: Colors.surface,
  },
  insideField: { paddingHorizontal: 16, paddingVertical: 11, gap: 5 },
  insideLabel: { lineHeight: 16 },
  insideText: { fontSize: 16 },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    // Keep a full touch target for the icons around the 22-point text line.
    height: 44,
    marginVertical: -11,
    paddingVertical: 11,
  },
  description: { height: 64 },
  filled: { backgroundColor: Colors.lavenderSoft },
  pressed: { backgroundColor: Colors.underlay },
  disabled: { opacity: 0.5 },
  input: {
    ...Typography.input,
    padding: 0,
    flexShrink: 1,
    minWidth: 0,
    maxHeight: '100%',
    includeFontPadding: false,
    textAlignVertical: 'center',
    outlineWidth: 0,
  },
  expand: { flexGrow: 1 },
  outline: {
    ...StyleSheet.absoluteFill,
    borderRadius: Radii.sm,
    borderWidth: 1.5,
    borderColor: Colors.iris,
  },
  errorOutline: { borderColor: Colors.error },
  errorText: { color: Colors.error },
});
