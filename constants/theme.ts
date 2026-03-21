import { useColorScheme } from 'react-native';

export const useTheme = () => {
  const isDark = useColorScheme() === 'dark';
  return {
    colors: {
      background: isDark ? '#121212' : '#FFFFFF',
      surface: isDark ? '#1E1E1E' : '#F8F9FA',
      primary: '#6200EE',
      primaryVariant: '#3700B3',
      secondary: '#03DAC6',
      error: '#B00020',
      onPrimary: '#FFFFFF',
      onSecondary: '#000000',
      onBackground: isDark ? '#FFFFFF' : '#000000',
      onSurface: isDark ? '#FFFFFF' : '#000000',
      outline: isDark ? '#40444B' : '#D0D7DE',
    },
    spacing: {
      xs: 4,
      sm: 8,
      md: 12,
      lg: 16,
      xl: 24,
    },
    borderRadius: {
      sm: 4,
      md: 8,
      lg: 12,
    },
    shadows: {
      sm: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
        elevation: 2,
      },
      md: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 3.84,
        elevation: 5,
      },
    },
    typography: {
      title: ['System', '700', 24],
      heading: ['System', '600', 20],
      body: ['System', '400', 16],
      caption: ['System', '400', 12],
    },
  };
};

