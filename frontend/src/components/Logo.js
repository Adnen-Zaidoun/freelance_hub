import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS, TYPOGRAPHY, SHADOWS, GRADIENTS } from '../constants/theme';

// App logo component (icon + optional wordmark)
// - Uses current gradient palette
// - No extra dependencies beyond expo-linear-gradient
// - Use: <Logo size={64} showWordmark />
export default function Logo({ size = 64, showWordmark = false, style }) {
  const borderRadius = Math.round(size * 0.22);
  const fontSize = Math.round(size * 0.45); // for FH letters
  const spacing = Math.round(size * 0.35);

  return (
    <View style={[styles.container, style]}> 
      <LinearGradient
        colors={GRADIENTS.secondary}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={[styles.icon, { width: size, height: size, borderRadius }]}
      >
        <View style={[styles.inner, { borderRadius: borderRadius - 2 }]}> 
          <Text style={[styles.monogram, { fontSize }]} accessibilityLabel="FreelanceHub Logo">
            FH
          </Text>
        </View>
      </LinearGradient>

      {showWordmark && (
        <Text style={[styles.wordmark, { marginLeft: spacing }]} numberOfLines={1}>
          FreelanceHub
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    ...SHADOWS.md,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  inner: {
    flex: 1,
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)', // subtle inner sheen
  },
  monogram: {
    color: COLORS.white,
    fontWeight: TYPOGRAPHY.extrabold,
    letterSpacing: 1,
  },
  wordmark: {
    color: COLORS.white,
    fontSize: TYPOGRAPHY['3xl'],
    fontWeight: TYPOGRAPHY.extrabold,
    textShadowColor: 'rgba(0,0,0,0.25)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  }
});