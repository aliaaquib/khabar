import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  Switch,
  Alert,
  Linking
} from 'react-native';
import { X, Lock, Shield, Eye, EyeOff, Bell, Share2, Database, Trash2, Globe } from 'lucide-react-native';
import { router } from 'expo-router';

type SecurityItem = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  hasSwitch?: boolean;
  hasNavigation?: boolean;
  onPress?: () => void;
};

export default function SecurityPrivacyScreen() {
  const [biometricEnabled, setBiometricEnabled] = useState(false);
  const [twoFactorAuth, setTwoFactorAuth] = useState(true);
  const [loginAlerts, setLoginAlerts] = useState(true);

  const securityItems: SecurityItem[] = [
    {
      id: 'biometric',
      title: 'Biometric Authentication',
      description: 'Use fingerprint or face recognition to secure your account',
      icon: <Lock size={20} color="#FF3B30" />,
      hasSwitch: true,
      onPress: () => setBiometricEnabled(!biometricEnabled)
    },
    {
      id: 'two-factor',
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security to your account',
      icon: <Shield size={20} color="#FF3B30" />,
      hasSwitch: true,
      onPress: () => setTwoFactorAuth(!twoFactorAuth)
    },
    {
      id: 'login-alerts',
      title: 'Login Alerts',
      description: 'Get notified when there is a new login to your account',
      icon: <Bell size={20} color="#FF3B30" />,
      hasSwitch: true,
      onPress: () => setLoginAlerts(!loginAlerts)
    },
    {
      id: 'password',
      title: 'Change Password',
      description: 'Update your account password',
      icon: <Lock size={20} color="#FF3B30" />,
      hasNavigation: true,
      onPress: () => Alert.alert('Coming Soon', 'Password change will be available in the next update')
    },
    {
      id: 'sessions',
      title: 'Active Sessions',
      description: 'View and manage devices where you are logged in',
      icon: <Globe size={20} color="#FF3B30" />,
      hasNavigation: true,
      onPress: () => Alert.alert('Coming Soon', 'Active sessions will be available in the next update')
    }
  ];

  const SecurityItem = ({ item }: { item: SecurityItem }) => (
    <TouchableOpacity 
      style={styles.securityItem}
      onPress={item.onPress}
      disabled={!item.onPress}
    >
      <View style={styles.securityIcon}>
        {item.icon}
      </View>
      <View style={styles.securityTextContainer}>
        <Text style={styles.securityTitle}>{item.title}</Text>
        <Text style={styles.securityDescription}>{item.description}</Text>
      </View>
      {item.hasSwitch && (
        <Switch
          value={item.id === 'biometric' 
            ? biometricEnabled 
            : item.id === 'two-factor' 
              ? twoFactorAuth 
              : item.id === 'login-alerts'
                ? loginAlerts
                : false
          }
          onValueChange={item.onPress}
          trackColor={{ false: '#767577', true: '#FFE5E5' }}
          thumbColor={item.id === 'biometric' 
            ? biometricEnabled 
              ? '#FF3B30' 
              : '#f4f3f4'
            : item.id === 'two-factor'
              ? twoFactorAuth
                ? '#FF3B30'
                : '#f4f3f4'
              : loginAlerts
                ? '#FF3B30'
                : '#f4f3f4'
          }
        />
      )}
      {item.hasNavigation && (
        <Text style={styles.navigationArrow}>›</Text>
      )}
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <X size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Security & Privacy</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.infoBox}>
          <View style={styles.infoIcon}>
            <Shield size={20} color="#FF3B30" />
          </View>
          <Text style={styles.infoText}>
            Keep your account secure with these security settings and features.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Security Settings</Text>
          <View style={[styles.securityList, { marginBottom: 24 }]}>
            {securityItems.map((item) => (
              <SecurityItem key={item.id} item={item} />
            ))}
          </View>
        </View>

        <View style={styles.footer}>
          <Shield size={16} color="#888" />
          <Text style={styles.footerText}>
            Last updated: {new Date().toLocaleDateString()}
          </Text>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  backButton: {
    padding: 4,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    textAlign: 'center',
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#888',
    marginBottom: 12,
    marginTop: 16,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  securityList: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  securityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: '#FFF5F5',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'flex-start',
  },
  infoIcon: {
    marginRight: 12,
    marginTop: 2,
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  securityIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  securityTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  securityTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  securityDescription: {
    fontSize: 13,
    color: '#888',
    lineHeight: 16,
  },
  navigationArrow: {
    fontSize: 20,
    color: '#888',
    marginLeft: 8,
  },
  footer: {
    alignItems: 'center',
    padding: 16,
  },
  footerText: {
    fontSize: 13,
    color: '#888',
    marginLeft: 8,
  },
});
