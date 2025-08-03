import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  Linking,
  Platform
} from 'react-native';
import { X, Mail, MessageCircle, HelpCircle, Clock, AlertCircle, Shield, Lock, Bell } from 'lucide-react-native';
import { router } from 'expo-router';

type FAQItem = {
  id: string;
  question: string;
  answer: string;
  icon: React.ReactNode;
};

const faqs: FAQItem[] = [
  {
    id: 'account',
    question: 'How do I manage my account?',
    answer: 'You can update your profile, change your password, and manage account settings from the Profile tab.',
    icon: <Shield size={20} color="#FF3B30" />
  },
  {
    id: 'notifications',
    question: 'How do I change notification settings?',
    answer: 'Go to Settings > Notifications to customize which notifications you receive.',
    icon: <Bell size={20} color="#FF3B30" />
  },
  {
    id: 'privacy',
    question: 'How is my data protected?',
    answer: 'We use industry-standard encryption and security measures to protect your data. Read our Privacy Policy for more details.',
    icon: <Lock size={20} color="#FF3B30" />
  },
  {
    id: 'subscription',
    question: 'How do I cancel my subscription?',
    answer: 'Go to Settings > Subscription and follow the prompts to manage or cancel your subscription.',
    icon: <Clock size={20} color="#FF3B30" />
  },
  {
    id: 'report',
    question: 'How do I report an issue?',
    answer: 'You can report issues directly through the app or contact our support team at support@stories-app.com',
    icon: <AlertCircle size={20} color="#FF3B30" />
  }
];

export default function HelpSupportScreen() {
  const [expandedItem, setExpandedItem] = React.useState<string | null>(null);

  const toggleItem = (id: string) => {
    setExpandedItem(expandedItem === id ? null : id);
  };

  const handleContactSupport = () => {
    Linking.openURL('mailto:support@stories-app.com');
  };

  const handleLiveChat = () => {
    alert('Live chat is coming soon!');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <X size={24} color="#000" />
        </TouchableOpacity>
        <Text style={styles.title}>Help & Support</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Frequently Asked Questions</Text>
          <View style={styles.faqList}>
            {faqs.map((item) => (
              <View key={item.id} style={styles.faqItem}>
                <TouchableOpacity 
                  style={styles.faqHeader}
                  onPress={() => toggleItem(item.id)}
                >
                  <View style={styles.faqIcon}>
                    {item.icon}
                  </View>
                  <Text style={styles.faqQuestion}>{item.question}</Text>
                  <Text style={styles.chevron}>
                    {expandedItem === item.id ? '−' : '+'}
                  </Text>
                </TouchableOpacity>
                
                {expandedItem === item.id && (
                  <View style={styles.faqAnswerContainer}>
                    <Text style={styles.faqAnswer}>{item.answer}</Text>
                  </View>
                )}
              </View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.contactOptions}>
            <TouchableOpacity 
              style={styles.contactButton}
              onPress={handleContactSupport}
            >
              <Mail size={20} color="#FF3B30" style={styles.contactIcon} />
              <Text style={styles.contactButtonText}>Email Support</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[styles.contactButton, styles.liveChatButton]}
              onPress={handleLiveChat}
            >
              <MessageCircle size={20} color="#FF3B30" style={styles.contactIcon} />
              <Text style={[styles.contactButtonText, { color: '#FF3B30' }]}>Live Chat</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.footer}>
          <HelpCircle size={16} color="#888" />
          <Text style={styles.footerText}>
            Our support team typically responds within 24 hours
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
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  faqList: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  faqItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  faqIcon: {
    marginRight: 12,
    width: 24,
    alignItems: 'center',
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    marginRight: 12,
  },
  chevron: {
    fontSize: 18,
    color: '#888',
    fontWeight: '600',
  },
  faqAnswerContainer: {
    padding: 16,
    paddingTop: 0,
    paddingLeft: 52,
  },
  faqAnswer: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  contactOptions: {
    backgroundColor: '#fff',
    borderRadius: 12,
    overflow: 'hidden',
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  liveChatButton: {
    borderBottomWidth: 0,
  },
  contactIcon: {
    marginRight: 12,
  },
  contactButtonText: {
    fontSize: 15,
    color: '#333',
    fontWeight: '500',
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 24,
    padding: 16,
  },
  footerText: {
    fontSize: 13,
    color: '#888',
    marginLeft: 8,
  },
});
