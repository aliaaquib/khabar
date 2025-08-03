import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  ActivityIndicator,
  Dimensions
} from 'react-native';
import { X } from 'lucide-react-native';
import { router } from 'expo-router';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 56) / 2; // 16px padding on each side + 24px gap between cards

const languages = [
  { id: 'en', name: 'English', emoji: '🇬🇧' },
  { id: 'es', name: 'Spanish', emoji: '🇪🇸' },
  { id: 'fr', name: 'French', emoji: '🇫🇷' },
  { id: 'de', name: 'German', emoji: '🇩🇪' },
  { id: 'it', name: 'Italian', emoji: '🇮🇹' },
  { id: 'pt', name: 'Portuguese', emoji: '🇵🇹' },
  { id: 'ru', name: 'Russian', emoji: '🇷🇺' },
  { id: 'zh', name: 'Chinese', emoji: '🇨🇳' },
  { id: 'ja', name: 'Japanese', emoji: '🇯🇵' },
  { id: 'ko', name: 'Korean', emoji: '🇰🇷' },
  { id: 'ar', name: 'Arabic', emoji: '🇸🇦' },
  { id: 'hi', name: 'Hindi', emoji: '🇮🇳' },
];

export default function LanguageScreen() {
  const [selectedLanguage, setSelectedLanguage] = React.useState('en');
  const [isLoading, setIsLoading] = React.useState(false);
  
  // Group languages into pairs for grid layout
  const groupedLanguages = [];
  for (let i = 0; i < languages.length; i += 2) {
    groupedLanguages.push(languages.slice(i, i + 2));
  }

  const handleLanguageSelect = async (languageId: string) => {
    if (isLoading) return;
    
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      setSelectedLanguage(languageId);
      
      // Show coming soon message
      alert('Language selection coming soon!');
      
      // Close the modal after selection
      router.back();
    } catch (error) {
      console.error('Error selecting language:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const LanguageItem = ({ item }: { item: typeof languages[0] }) => (
    <TouchableOpacity
      style={[
        styles.languageItem,
        selectedLanguage === item.id && styles.languageItemSelected
      ]}
      onPress={() => handleLanguageSelect(item.id)}
      disabled={isLoading}
    >
      <View style={[
        styles.languageIconContainer,
        selectedLanguage === item.id && styles.languageIconContainerSelected
      ]}>
        <Text style={styles.languageEmoji}>{item.emoji}</Text>
      </View>
      <Text style={styles.languageName}>{item.name}</Text>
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
        <Text style={styles.title}>Language</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Select your preferred language for the app
        </Text>

        <ScrollView style={styles.scrollView}>
          <View style={styles.languageGrid}>
            {groupedLanguages.map((row, rowIndex) => (
              <View key={`row-${rowIndex}`} style={styles.languageRow}>
                {row.map((language) => (
                  <LanguageItem key={language.id} item={language} />
                ))}
              </View>
            ))}
          </View>
        </ScrollView>
      </View>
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
  },
  scrollView: {
    flex: 1,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
    paddingHorizontal: 24,
    lineHeight: 20,
  },
  languageGrid: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  languageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  languageItem: {
    width: CARD_WIDTH,
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  languageItemSelected: {
    backgroundColor: '#FFF5F5',
    borderColor: '#FF3B30',
  },
  languageIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  languageIconContainerSelected: {
    backgroundColor: '#FFE5E5',
    borderColor: '#FFC2C2',
  },
  languageEmoji: {
    fontSize: 24,
  },
  languageName: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    color: '#333',
  },
});
