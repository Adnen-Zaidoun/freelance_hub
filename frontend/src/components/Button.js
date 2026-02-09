import React, { useRef } from 'react';
import { TouchableOpacity, Animated, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { COLORS, TYPOGRAPHY, SPACING, BORDER_RADIUS, SHADOWS } from '../constants/theme';

export default function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  loading = false,
  onPress,
  style,
  textStyle,
  ...props 
}) {
  const scaleValue = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (!disabled && !loading) {
      Animated.spring(scaleValue, {
        toValue: 0.96,
        // Web may not support native driver for this transform in RNW fallback
        useNativeDriver: false,
      }).start();
    }
  };

  const handlePressOut = () => {
    if (!disabled && !loading) {
      Animated.spring(scaleValue, {
        toValue: 1,
        // Web may not support native driver for this transform in RNW fallback
        useNativeDriver: false,
      }).start();
    }
  };

  const getButtonStyle = () => {
    const baseStyle = [styles.button, styles[size]];
    
    if (disabled || loading) {
      baseStyle.push(styles.disabled);
    } else {
      baseStyle.push(styles[variant]);
    }
    
    return baseStyle;
  };

  const getTextStyle = () => {
    const baseTextStyle = [styles.text, styles[`${size}Text`]];
    
    if (variant === 'outline' || variant === 'ghost') {
      baseTextStyle.push(styles.primaryText);
    } else if (variant === 'secondary') {
      baseTextStyle.push(styles.secondaryText);
    } else {
      baseTextStyle.push(styles.whiteText);
    }
    
    return baseTextStyle;
  };

  return (
    <TouchableOpacity
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={disabled || loading ? undefined : onPress}
      disabled={disabled || loading}
      {...props}
    >
      <Animated.View style={[
        getButtonStyle(),
        style,
        { transform: [{ scale: scaleValue }] }
      ]}>
        {loading ? (
          <ActivityIndicator 
            color={variant === 'outline' || variant === 'ghost' ? COLORS.primary : COLORS.white} 
            size="small" 
          />
        ) : (
          <Text style={[getTextStyle(), textStyle]}>
            {children}
          </Text>
        )}
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: BORDER_RADIUS.lg,
    flexDirection: 'row',
  },
  
  // Sizes
  sm: {
    paddingHorizontal: SPACING.md,
    paddingVertical: SPACING.sm,
    minHeight: 36,
  },
  md: {
    paddingHorizontal: SPACING.lg,
    paddingVertical: SPACING.md,
    minHeight: 44,
  },
  lg: {
    paddingHorizontal: SPACING.xl,
    paddingVertical: SPACING.lg,
    minHeight: 52,
  },
  
  // Variants
  primary: {
    backgroundColor: COLORS.primary,
    ...SHADOWS.md,
  },
  secondary: {
    backgroundColor: COLORS.gray600,
    ...SHADOWS.md,
  },
  success: {
    backgroundColor: COLORS.success,
    ...SHADOWS.md,
  },
  warning: {
    backgroundColor: COLORS.warning,
    ...SHADOWS.md,
  },
  error: {
    backgroundColor: COLORS.error,
    ...SHADOWS.md,
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 2,
    borderColor: COLORS.primary,
  },
  ghost: {
    backgroundColor: 'transparent',
  },
  
  // States
  disabled: {
    backgroundColor: COLORS.gray300,
    shadowOpacity: 0,
    elevation: 0,
  },
  
  // Text styles
  text: {
    fontWeight: TYPOGRAPHY.semibold,
    textAlign: 'center',
  },
  smText: {
    fontSize: TYPOGRAPHY.sm,
  },
  mdText: {
    fontSize: TYPOGRAPHY.base,
  },
  lgText: {
    fontSize: TYPOGRAPHY.lg,
  },
  whiteText: {
    color: COLORS.white,
  },
  primaryText: {
    color: COLORS.primary,
  },
  secondaryText: {
    color: COLORS.white,
  },
});