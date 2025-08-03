import { useColorScheme } from 'react-native';
import { useEffect, useState } from 'react';
import * as NavigationBar from 'expo-navigation-bar';
import { useColorScheme as useDeviceColorScheme } from 'nativewind';

type Theme = 'light' | 'dark' | 'system';

export function useTheme() {
  const { colorScheme, toggleColorScheme, setColorScheme } = useDeviceColorScheme();
  const systemColorScheme = useColorScheme();
  const [theme, setTheme] = useState<Theme>('system');

  // Update the theme based on user preference
  const updateTheme = (newTheme: Theme) => {
    setTheme(newTheme);
    // Save to storage if needed (e.g., AsyncStorage)
    // AsyncStorage.setItem('user-theme', newTheme);
  };

  // Apply theme changes
  useEffect(() => {
    const applyTheme = async () => {
      const selectedTheme = theme === 'system' ? systemColorScheme : theme;
      
      // Update status bar and navigation bar colors
      NavigationBar.setBackgroundColorAsync(
        selectedTheme === 'dark' ? '#000000' : '#ffffff'
      );
      NavigationBar.setButtonStyleAsync(
        selectedTheme === 'dark' ? 'light' : 'dark'
      );
      
      // Update the nativewind color scheme
      setColorScheme(selectedTheme || 'light');
    };

    applyTheme();
  }, [theme, systemColorScheme, setColorScheme]);

  // Load saved theme on mount
  useEffect(() => {
    const loadSavedTheme = async () => {
      try {
        // Load from storage if needed
        // const savedTheme = await AsyncStorage.getItem('user-theme');
        // if (savedTheme && ['light', 'dark', 'system'].includes(savedTheme)) {
        //   setTheme(savedTheme as Theme);
        // }
      } catch (error) {
        console.error('Failed to load theme', error);
      }
    };

    loadSavedTheme();
  }, []);

  return {
    theme,
    isDark: colorScheme === 'dark',
    toggleTheme: () => toggleColorScheme(),
    setTheme: updateTheme,
  };
}

export default useTheme;
