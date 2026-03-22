import { useColorScheme } from 'react-native';

export const PALETTE = {
  indigo400: '#818CF8',
  indigo600: '#4F46E5',
  indigo800: '#3730A3',
  emerald400: '#34D399',
  emerald600: '#059669',
  amber400:   '#FBBF24',
  amber600:   '#D97706',
  rose400:    '#FB7185',
  rose600:    '#E11D48',
  slate50:    '#F8FAFC',
  slate100:   '#F1F5F9',
  slate200:   '#E2E8F0',
  slate300:   '#CBD5E1',
  slate400:   '#94A3B8',
  slate500:   '#64748B',
  slate600:   '#475569',
  slate700:   '#334155',
  slate800:   '#1E293B',
  slate900:   '#0F172A',
};

export const useTheme = () => {
  const isDark = useColorScheme() === 'dark';
  return {
    isDark,
    colors: {
      background:      isDark ? PALETTE.slate900 : PALETTE.slate50,
      surface:         isDark ? PALETTE.slate800 : '#FFFFFF',
      surfaceVariant:  isDark ? '#1A2436'        : PALETTE.slate100,
      primary:         isDark ? PALETTE.indigo400 : PALETTE.indigo600,
      onPrimary:       '#FFFFFF',
      onBackground:    isDark ? PALETTE.slate100 : PALETTE.slate900,
      onSurface:       isDark ? PALETTE.slate200 : PALETTE.slate800,
      muted:           isDark ? PALETTE.slate500  : PALETTE.slate400,
      outline:         isDark ? PALETTE.slate700  : PALETTE.slate200,
      placeholder:     isDark ? PALETTE.slate600  : PALETTE.slate300,
      // Status
      statusPending:      isDark ? PALETTE.rose400    : PALETTE.rose600,
      statusPendingBg:    isDark ? '#2D0A14'          : '#FFF1F2',
      statusInProgress:   isDark ? PALETTE.amber400   : PALETTE.amber600,
      statusInProgressBg: isDark ? '#231400'          : '#FFFBEB',
      statusCompleted:    isDark ? PALETTE.emerald400  : PALETTE.emerald600,
      statusCompletedBg:  isDark ? '#011D14'          : '#ECFDF5',
    },
    spacing: { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 },
    borderRadius: { sm: 6, md: 10, lg: 16, xl: 24, full: 9999 },
    shadows: {
      sm: {
        shadowColor:   isDark ? '#000' : PALETTE.indigo600,
        shadowOffset:  { width: 0, height: 2 },
        shadowOpacity: isDark ? 0.35 : 0.06,
        shadowRadius:  4,
        elevation:     2,
      },
      md: {
        shadowColor:   isDark ? '#000' : PALETTE.indigo600,
        shadowOffset:  { width: 0, height: 4 },
        shadowOpacity: isDark ? 0.45 : 0.09,
        shadowRadius:  10,
        elevation:     6,
      },
    },
  };
};

export type Theme = ReturnType<typeof useTheme>;
