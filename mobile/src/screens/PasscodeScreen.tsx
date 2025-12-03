import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Vibration } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { colors, spacing, fontSize, borderRadius } from '../lib/theme';
import { useApp } from '../lib/app-context';

interface PasscodeScreenProps {
  mode: 'unlock' | 'set';
  onSuccess?: () => void;
}

export default function PasscodeScreen({ mode, onSuccess }: PasscodeScreenProps) {
  const { unlockApp, setPasscode } = useApp();
  const [code, setCode] = useState('');
  const [confirmCode, setConfirmCode] = useState('');
  const [step, setStep] = useState<'enter' | 'confirm'>('enter');
  const [error, setError] = useState('');

  const maxLength = 4;

  const handlePress = async (num: string) => {
    if (code.length >= maxLength) return;

    const newCode = code + num;
    setCode(newCode);
    setError('');

    if (newCode.length === maxLength) {
      if (mode === 'unlock') {
        const success = await unlockApp(newCode);
        if (success) {
          onSuccess?.();
        } else {
          Vibration.vibrate(100);
          setError('Incorrect passcode');
          setCode('');
        }
      } else {
        if (step === 'enter') {
          setConfirmCode(newCode);
          setCode('');
          setStep('confirm');
        } else {
          if (newCode === confirmCode) {
            await setPasscode(newCode);
            onSuccess?.();
          } else {
            Vibration.vibrate(100);
            setError('Passcodes do not match');
            setCode('');
            setStep('enter');
            setConfirmCode('');
          }
        }
      }
    }
  };

  const handleDelete = () => {
    setCode(code.slice(0, -1));
    setError('');
  };

  const renderDots = () => (
    <View style={styles.dotsContainer}>
      {[...Array(maxLength)].map((_, i) => (
        <View
          key={i}
          style={[
            styles.dot,
            i < code.length && styles.dotFilled,
            error && styles.dotError,
          ]}
        />
      ))}
    </View>
  );

  const renderKeypad = () => (
    <View style={styles.keypad}>
      {[
        ['1', '2', '3'],
        ['4', '5', '6'],
        ['7', '8', '9'],
        ['', '0', 'delete'],
      ].map((row, rowIndex) => (
        <View key={rowIndex} style={styles.keypadRow}>
          {row.map((key, keyIndex) => (
            <TouchableOpacity
              key={keyIndex}
              style={[
                styles.key,
                key === '' && styles.keyHidden,
              ]}
              onPress={() => {
                if (key === 'delete') {
                  handleDelete();
                } else if (key !== '') {
                  handlePress(key);
                }
              }}
              disabled={key === ''}
            >
              {key === 'delete' ? (
                <Ionicons name="backspace-outline" size={28} color={colors.textPrimary} />
              ) : (
                <Text style={styles.keyText}>{key}</Text>
              )}
            </TouchableOpacity>
          ))}
        </View>
      ))}
    </View>
  );

  return (
    <LinearGradient
      colors={[colors.backgroundStart, colors.backgroundMid, colors.backgroundEnd]}
      style={styles.container}
    >
      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <View style={styles.iconCircle}>
            <Ionicons name="lock-closed" size={40} color={colors.accent} />
          </View>
        </View>

        <Text style={styles.title}>
          {mode === 'unlock' 
            ? 'Enter Passcode' 
            : step === 'enter' 
              ? 'Set Your Passcode'
              : 'Confirm Passcode'
          }
        </Text>
        <Text style={styles.subtitle}>
          {mode === 'unlock'
            ? 'Enter your 4-digit passcode to continue'
            : step === 'enter'
              ? 'Create a 4-digit passcode to secure your app'
              : 'Re-enter your passcode to confirm'
          }
        </Text>

        {renderDots()}

        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : (
          <View style={styles.errorPlaceholder} />
        )}

        {renderKeypad()}
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
  },
  iconContainer: {
    marginBottom: spacing.xl,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(76, 175, 80, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: fontSize['2xl'],
    fontWeight: 'bold',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  subtitle: {
    fontSize: fontSize.sm,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: spacing.xl,
  },
  dotsContainer: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    borderWidth: 2,
    borderColor: colors.textSecondary,
  },
  dotFilled: {
    backgroundColor: colors.accent,
    borderColor: colors.accent,
  },
  dotError: {
    borderColor: colors.error,
    backgroundColor: 'rgba(244, 67, 54, 0.3)',
  },
  errorText: {
    fontSize: fontSize.sm,
    color: colors.error,
    height: 20,
  },
  errorPlaceholder: {
    height: 20,
  },
  keypad: {
    marginTop: spacing.xl,
  },
  keypadRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.md,
  },
  key: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: spacing.md,
  },
  keyHidden: {
    backgroundColor: 'transparent',
  },
  keyText: {
    fontSize: fontSize['2xl'],
    fontWeight: '600',
    color: colors.textPrimary,
  },
});
