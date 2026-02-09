import React from 'react';
import { Text } from 'react-native';
import { COLORS } from '../constants/theme';

// For now, we'll use a fallback system with emojis until vector icons are properly configured
// This component provides a consistent interface for icons throughout the app

const ICON_MAP = {
  // Navigation & UI
  'home': '🏠',
  'menu': '☰',
  'back': '←',
  'close': '✕',
  'search': '🔍',
  'filter': '🔽',
  'more': '⋯',
  'settings': '⚙️',
  'help': '❓',
  
  // Actions
  'add': '➕',
  'edit': '✏️',
  'delete': '🗑️',
  'save': '💾',
  'share': '📤',
  'download': '⬇️',
  'upload': '⬆️',
  'refresh': '🔄',
  'send': '📤',
  
  // Status & Feedback
  'success': '✅',
  'error': '❌',
  'warning': '⚠️',
  'info': 'ℹ️',
  'loading': '⏳',
  'check': '✓',
  'star': '⭐',
  'heart': '❤️',
  'like': '👍',
  
  // Business & Work
  'briefcase': '💼',
  'money': '💰',
  'chart': '📊',
  'calendar': '📅',
  'clock': '⏰',
  'location': '📍',
  'company': '🏢',
  'user': '👤',
  'users': '👥',
  'profile': '👤',
  
  // Communication
  'message': '💬',
  'mail': '📧',
  'phone': '📞',
  'notification': '🔔',
  'chat': '💬',
  
  // Files & Documents
  'document': '📄',
  'folder': '📂',
  'image': '🖼️',
  'attachment': '📎',
  'pdf': '📋',
  
  // Tech & Skills
  'code': '💻',
  'design': '🎨',
  'mobile': '📱',
  'web': '🌐',
  'database': '🗄️',
  'api': '🔌',
  
  // Arrows & Navigation
  'arrow-right': '→',
  'arrow-left': '←',
  'arrow-up': '↑',
  'arrow-down': '↓',
  'chevron-right': '›',
  'chevron-left': '‹',
  'chevron-up': '⌃',
  'chevron-down': '⌄',
  
  // Social & Rating
  'verified': '✓',
  'premium': '👑',
  'badge': '🏆',
  'award': '🥇',
  
  // Eye & Visibility
  'eye': '👁️',
  'eye-off': '🙈',
  'visible': '👁️',
  'hidden': '🙈',
};

export default function Icon({ 
  name, 
  size = 20, 
  color = COLORS.textSecondary,
  style,
  ...props 
}) {
  const iconChar = ICON_MAP[name] || name || '?';
  
  return (
    <Text 
      style={[
        {
          fontSize: size,
          color: color,
          textAlign: 'center',
        },
        style
      ]}
      {...props}
    >
      {iconChar}
    </Text>
  );
}

// Export icon names for autocomplete and consistency
export const IconNames = Object.keys(ICON_MAP);