import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  Linking
} from 'react-native';
import { X, Shield, Lock, Mail, Globe } from 'lucide-react-native';
import { router } from 'expo-router';

export default function PrivacyPolicyScreen() {
  const currentYear = new Date().getFullYear();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <X size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Privacy Policy</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.lastUpdated}>Last updated: {new Date().toLocaleDateString()}</Text>
          
          <Text style={styles.sectionTitle}>1. Information We Collect</Text>
          <Text style={styles.paragraph}>
            We collect information that you provide directly to us, such as when you create an account, update your profile, or contact us for support. This may include:
          </Text>
          <Text style={styles.listItem}>• Name, email address, and other contact information</Text>
          <Text style={styles.listItem}>• Profile information and preferences</Text>
          <Text style={styles.listItem}>• Content you create, upload, or share</Text>
          <Text style={styles.listItem}>• Communications with us</Text>

          <Text style={styles.sectionTitle}>2. How We Use Your Information</Text>
          <Text style={styles.paragraph}>
            We use the information we collect to:
          </Text>
          <Text style={styles.listItem}>• Provide, maintain, and improve our services</Text>
          <Text style={styles.listItem}>• Personalize your experience</Text>
          <Text style={styles.listItem}>• Communicate with you about products, services, and events</Text>
          <Text style={styles.listItem}>• Monitor and analyze usage and trends</Text>
          <Text style={styles.listItem}>• Detect, investigate, and prevent security incidents</Text>

          <Text style={styles.sectionTitle}>3. Information Sharing</Text>
          <Text style={styles.paragraph}>
            We do not sell or rent your personal information to third parties. We may share your information in the following circumstances:
          </Text>
          <Text style={styles.listItem}>• With service providers who perform services on our behalf</Text>
          <Text style={styles.listItem}>• When required by law or to protect rights and safety</Text>
          <Text style={styles.listItem}>• In connection with a merger, sale, or asset transfer</Text>

          <Text style={styles.sectionTitle}>4. Data Security</Text>
          <Text style={styles.paragraph}>
            We implement appropriate technical and organizational measures to protect your personal information. However, no method of transmission over the Internet or electronic storage is 100% secure.
          </Text>

          <Text style={styles.sectionTitle}>5. Your Choices</Text>
          <Text style={styles.paragraph}>
            You can access, update, or delete your account information at any time through the app settings. You may also opt out of receiving promotional communications from us.
          </Text>

          <Text style={styles.sectionTitle}>6. Children's Privacy</Text>
          <Text style={styles.paragraph}>
            Our services are not intended for children under 13. We do not knowingly collect personal information from children under 13.
          </Text>

          <Text style={styles.sectionTitle}>7. Changes to This Policy</Text>
          <Text style={styles.paragraph}>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
          </Text>

          <Text style={styles.sectionTitle}>8. Contact Us</Text>
          <Text style={[styles.paragraph, { marginBottom: 40 }]}>
            If you have any questions about this Privacy Policy, please contact us at:
          </Text>
          
          <View style={styles.contactItem}>
            <Mail size={18} color="#666" style={styles.contactIcon} />
            <Text style={styles.contactText}>privacy@stories-app.com</Text>
          </View>
          
          <View style={styles.contactItem}>
            <Globe size={18} color="#666" style={styles.contactIcon} />
            <Text style={styles.contactText}>www.stories-app.com/privacy</Text>
          </View>

          <Text style={[styles.footerText, { marginTop: 40 }]}>
            © {currentYear} Stories App. All rights reserved.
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
    marginBottom: 24,
  },
  lastUpdated: {
    fontSize: 13,
    color: '#888',
    marginBottom: 24,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginTop: 24,
    marginBottom: 12,
  },
  paragraph: {
    fontSize: 15,
    lineHeight: 22,
    color: '#444',
    marginBottom: 12,
  },
  listItem: {
    fontSize: 15,
    lineHeight: 22,
    color: '#444',
    marginLeft: 16,
    marginBottom: 4,
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    paddingLeft: 8,
  },
  contactIcon: {
    marginRight: 12,
  },
  contactText: {
    fontSize: 15,
    color: '#0066CC',
  },
  footerText: {
    fontSize: 13,
    color: '#888',
    textAlign: 'center',
    marginTop: 8,
  },
});
