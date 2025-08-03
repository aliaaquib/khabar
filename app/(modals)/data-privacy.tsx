import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  Switch,
  Linking,
  Alert
} from 'react-native';
import { X, Shield, Database, Download, Eye, Trash2, Lock, Globe, User, Bell } from 'lucide-react-native';
import { router } from 'expo-router';

type PrivacyItem = {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  hasSwitch?: boolean;
  hasNavigation?: boolean;
  onPress?: () => void;
};

export default function DataPrivacyScreen() {
  const [dataSharing, setDataSharing] = useState(true);
  const [personalizedAds, setPersonalizedAds] = useState(true);
  const [locationTracking, setLocationTracking] = useState(false);

  const privacyItems: PrivacyItem[] = [
    {
      id: 'data',
      title: 'Data Sharing',
      description: 'Allow us to use your data to improve our services',
      icon: <Database size={20} color="#FF3B30" />,
      hasSwitch: true,
      onPress: () => setDataSharing(!dataSharing)
    },
    {
      id: 'ads',
      title: 'Personalized Ads',
      description: 'See more relevant ads based on your interests',
      icon: <Eye size={20} color="#FF3B30" />,
      hasSwitch: true,
      onPress: () => setPersonalizedAds(!personalizedAds)
    },
    {
      id: 'location',
      title: 'Location Data',
      description: 'Allow us to access your location for better recommendations',
      icon: <Globe size={20} color="#FF3B30" />,
      hasSwitch: true,
      onPress: () => setLocationTracking(!locationTracking)
    },
    {
      id: 'download',
      title: 'Download Your Data',
      description: 'Get a copy of all your data from our services',
      icon: <Download size={20} color="#FF3B30" />,
      hasNavigation: true,
      onPress: () => Alert.alert('Coming Soon', 'Data download will be available in the next update')
    },
    {
      id: 'delete',
      title: 'Delete Activity',
      description: 'Delete specific activity data from your account',
      icon: <Trash2 size={20} color="#FF3B30" />,
      hasNavigation: true,
      onPress: () => Alert.alert('Coming Soon', 'Activity deletion will be available in the next update')
    },
    {
      id: 'policy',
      title: 'Privacy Policy',
      description: 'Learn how we handle your data',
      icon: <Shield size={20} color="#FF3B30" />,
      hasNavigation: true,
      onPress: () => router.push('/(modals)/privacy-policy')
    }
  ];

  const PrivacyItem = ({ item }: { item: PrivacyItem }) => (
    <TouchableOpacity 
      style={styles.privacyItem}
      onPress={item.onPress}
      disabled={!item.onPress}
    >
      <View style={styles.privacyIcon}>
        {item.icon}
      </View>
      <View style={styles.privacyTextContainer}>
        <Text style={styles.privacyTitle}>{item.title}</Text>
        <Text style={styles.privacyDescription}>{item.description}</Text>
      </View>
      {item.hasSwitch && (
        <Switch
          value={item.id === 'data' 
            ? dataSharing 
            : item.id === 'ads' 
              ? personalizedAds 
              : locationTracking
          }
          onValueChange={item.onPress}
          trackColor={{ false: '#767577', true: '#FFE5E5' }}
          thumbColor={item.id === 'data' 
            ? dataSharing ? '#FF3B30' : '#f4f3f4'
            : item.id === 'ads'
              ? personalizedAds ? '#FF3B30' : '#f4f3f4'
              : locationTracking ? '#FF3B30' : '#f4f3f4'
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
        <Text style={styles.title}>Data & Privacy</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.infoBox}>
          <View style={styles.infoIcon}>
            <Lock size={20} color="#FF3B30" />
          </View>
          <Text style={styles.infoText}>
            Your privacy is important to us. You're in control of your data and how it's used.
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Data Controls</Text>
          <View style={styles.privacyList}>
            {privacyItems.slice(0, 3).map((item) => (
              <PrivacyItem key={item.id} item={item} />
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Your Data</Text>
          <View style={[styles.privacyList, { marginBottom: 24 }]}>
            {privacyItems.slice(3).map((item) => (
              <PrivacyItem key={item.id} item={item} />
            ))}
          </View>
        </View>

        <View style={styles.footer}>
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
  privacyList: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  privacyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F5',
  },
  privacyIcon: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFF0F0',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  privacyTextContainer: {
    flex: 1,
    marginRight: 12,
  },
  privacyTitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  privacyDescription: {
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
    fontSize: 12,
    color: '#999',
  },
});
