import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView, 
  SafeAreaView,
  Image,
  FlatList,
  Alert,
  ActivityIndicator,
  Dimensions
} from 'react-native';
import { ChevronLeft, X } from 'lucide-react-native';
import { router } from 'expo-router';
import { AuthService } from '@/services/authService';
import { useEffect } from 'react';

const { width } = Dimensions.get('window');
const CARD_WIDTH = (width - 56) / 2; // 16px padding on each side + 24px gap between cards

type Interest = {
  id: string;
  name: string;
  icon: string;
  selected: boolean;
};

const interestsData: Interest[] = [
  { id: 'politics', name: 'Politics', icon: '🏛️', selected: false },
  { id: 'technology', name: 'Technology', icon: '💻', selected: false },
  { id: 'sports', name: 'Sports', icon: '⚽', selected: false },
  { id: 'finance', name: 'Finance', icon: '💰', selected: false },
  { id: 'culture', name: 'Culture & Arts', icon: '🎨', selected: false },
  { id: 'science', name: 'Science', icon: '🔬', selected: false },
  { id: 'health', name: 'Health', icon: '🏥', selected: false },
  { id: 'environment', name: 'Environment', icon: '🌱', selected: false },
  { id: 'business', name: 'Business', icon: '💼', selected: false },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', selected: false },
  { id: 'fashion', name: 'Fashion', icon: '👕', selected: false },
  { id: 'food', name: 'Food', icon: '🍔', selected: false },
];

export default function InterestsScreen() {
  const [interests, setInterests] = useState<Interest[]>(interestsData);
  const [selectedCount, setSelectedCount] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  
  // Group interests into pairs for grid layout
  const groupedInterests = [];
  for (let i = 0; i < interests.length; i += 2) {
    groupedInterests.push(interests.slice(i, i + 2));
  }

  // Load saved interests on mount
  useEffect(() => {
    const loadInterests = async () => {
      try {
        const savedInterests = await AuthService.getUserInterests();
        
        setInterests(prevInterests => 
          prevInterests.map(interest => ({
            ...interest,
            selected: savedInterests.includes(interest.id)
          }))
        );
        
        setSelectedCount(savedInterests.length);
      } catch (error) {
        console.error('Failed to load interests:', error);
      }
    };

    loadInterests();
  }, []);

  const toggleInterest = (id: string) => {
    const updatedInterests = interests.map(interest => 
      interest.id === id 
        ? { ...interest, selected: !interest.selected }
        : interest
    );
    setInterests(updatedInterests);
    setSelectedCount(updatedInterests.filter(i => i.selected).length);
  };

  const saveInterests = async () => {
    try {
      setIsSaving(true);
      const selectedInterestIds = interests
        .filter(interest => interest.selected)
        .map(interest => interest.id);
      
      await AuthService.saveUserInterests(selectedInterestIds);
      router.back();
    } catch (error) {
      console.error('Failed to save interests:', error);
      // You might want to show an error message to the user here
      Alert.alert('Error', 'Failed to save your interests. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const InterestItem = ({ item }: { item: Interest }) => (
    <TouchableOpacity
      style={[
        styles.interestItem,
        item.selected && styles.interestItemSelected
      ]}
      onPress={() => toggleInterest(item.id)}
    >
      <View style={[
        styles.interestIconContainer,
        item.selected && styles.interestIconContainerSelected
      ]}>
        <Text style={styles.interestIcon}>{item.icon}</Text>
      </View>
      <Text style={styles.interestName}>{item.name}</Text>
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
        <Text style={styles.title}>Interests</Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.content}>
        <Text style={styles.subtitle}>
          Select topics you're interested in to personalize your feed
        </Text>

        <ScrollView style={styles.scrollView}>
          <View style={styles.interestGrid}>
            {groupedInterests.map((row, rowIndex) => (
              <View key={`row-${rowIndex}`} style={styles.interestRow}>
                {row.map((item) => (
                  <InterestItem key={item.id} item={item} />
                ))}
              </View>
            ))}
          </View>
        </ScrollView>

        <View style={styles.footer}>
          <TouchableOpacity 
            style={[
              styles.saveButton, 
              (selectedCount === 0 || isSaving) && styles.saveButtonDisabled
            ]}
            onPress={saveInterests}
            disabled={selectedCount === 0 || isSaving}
          >
            {isSaving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.saveButtonText}>
                {selectedCount > 0 
                  ? `Save ${selectedCount} Interest${selectedCount > 1 ? 's' : ''}`
                  : 'Select Interests'}
              </Text>
            )}
          </TouchableOpacity>
        </View>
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
  interestGrid: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },
  interestRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  interestItem: {
    width: CARD_WIDTH,
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#F8F8F8',
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  interestItemSelected: {
    backgroundColor: '#FFF5F5',
    borderColor: '#FF3B30',
  },
  interestIconContainer: {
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
  interestIconContainerSelected: {
    backgroundColor: '#FFE5E5',
    borderColor: '#FFC2C2',
  },
  interestIcon: {
    fontSize: 24,
  },
  interestName: {
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    color: '#333',
  },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#fff',
  },
  saveButton: {
    backgroundColor: '#FF3B30',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    height: 56,
  },
  saveButtonDisabled: {
    backgroundColor: '#FFD6D6',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
