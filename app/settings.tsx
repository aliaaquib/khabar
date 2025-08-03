import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Switch,
  Alert,
} from 'react-native';
import { ChevronLeft, ChevronRight } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

const interests = [
  'Politics', 'Technology', 'Sports', 'Finance', 'Culture & Arts', 
  'Science', 'Health', 'Environment', 'Business', 'Entertainment'
];

const languages = [
  { code: 'en', name: 'English' },
  { code: 'fr', name: 'Français' },
  { code: 'es', name: 'Español' },
  { code: 'de', name: 'Deutsch' },
];

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const [notifications, setNotifications] = useState(true);
  const [selectedInterests, setSelectedInterests] = useState<string[]>(['Politics', 'Technology']);
  const [selectedLanguage, setSelectedLanguage] = useState('en');

  type SettingOption = {
    id: string;
    label: string;
    type: 'button' | 'navigation' | 'toggle';
    action: (value?: any) => void;
    value?: boolean;
  };

  const settingsOptions: SettingOption[] = [
    {
      id: 'go-premium',
      label: 'Go Premium',
      type: 'button',
      action: () => router.push('/(modals)/subscription'),
    },
    {
      id: 'interests',
      label: 'Interests',
      type: 'navigation',
      action: () => router.push('/(modals)/interests'),
    },
    {
      id: 'language',
      label: 'Language',
      type: 'navigation',
      action: () => router.push('/(modals)/language'),
    },
    {
      id: 'notifications',
      label: 'Notifications',
      type: 'toggle',
      action: (value: boolean) => setNotifications(value),
      value: notifications,
    },
    {
      id: 'help',
      label: 'Help and Support',
      type: 'navigation',
      action: () => showHelpInfo(),
    },
    {
      id: 'security',
      label: 'Security',
      type: 'navigation',
      action: () => showSecurityInfo(),
    },
    {
      id: 'data-privacy',
      label: 'Data & Privacy',
      type: 'navigation',
      action: () => router.push('/(modals)/data-privacy'),
    },
  ];

  const showHelpInfo = () => {
    Alert.alert(
      'Help & Support',
      'We are here to help you! Contact us at:\n\n• Email: support@stories-app.com\n• Phone: +1 (555) 123-4567\n• Live Chat: Available 24/7 in the app\n\nFor technical issues, please include your device information and a description of the problem.'
    );
  };

  const showSecurityInfo = () => {
    Alert.alert(
      'Privacy & Security',
      'Your privacy is our priority. We:\n\n• Encrypt all personal data\n• Never share your information with third parties\n• Use secure authentication methods\n• Regularly audit our security practices\n\nFor our complete privacy policy, visit: stories-app.com/privacy'
    );
  };

  const handleLogout = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: async () => {
            await logout();
            router.replace('/(tabs)');
          }
        }
      ]
    );
  };

  const handleAuthAction = () => {
    router.push('/auth/sign-in');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <ChevronLeft size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.scrollView}>

        {/* Settings Options */}
        <View style={styles.section}>
          {settingsOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[
                styles.optionItem,
                option.type === 'button' && styles.premiumButton,
              ]}
              onPress={() => option.action(option.value)}
              disabled={option.type === 'toggle'}
            >
              <Text style={[
                styles.optionLabel,
                option.type === 'button' && styles.premiumButtonText,
              ]}>
                {option.label}
              </Text>
              
              {option.type === 'navigation' && (
                <ChevronRight size={20} color="#9ca3af" />
              )}
              
              {option.type === 'toggle' && (
                <Switch
                  value={option.value}
                  onValueChange={option.action}
                  trackColor={{ false: '#e5e7eb', true: '#1f2937' }}
                  thumbColor="#ffffff"
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        {/* Auth Button */}
        <View style={styles.section}>
          <TouchableOpacity
            style={styles.authButton}
            onPress={user ? handleLogout : handleAuthAction}
          >
            <Text style={user ? styles.logoutText : styles.loginText}>
              {user ? 'Sign Out' : 'Sign In / Create Account'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  section: {
    marginBottom: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderTopWidth: 1,
    borderColor: '#f3f4f6',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderColor: '#f3f4f6',
  },
  authOption: {
    borderBottomWidth: 0,
    marginTop: 20,
  },
  optionLabel: {
    fontSize: 16,
    color: '#1f2937',
    fontWeight: '400',
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  loginText: {
    color: '#3b82f6',
  },
  authButton: {
    backgroundColor: '#FF3B30',
    borderRadius: 8,
    margin: 16,
    marginTop: 32,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutButton: {
    backgroundColor: '#ef4444',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
});