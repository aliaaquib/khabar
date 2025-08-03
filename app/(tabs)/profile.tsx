import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, FlatList, Modal, TextInput, Alert, TouchableWithoutFeedback, Keyboard, Platform, ActivityIndicator, KeyboardAvoidingView, ScrollView, SafeAreaView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { Settings, Edit2 as Edit, LogIn, X, Camera, Image as ImageIcon } from 'lucide-react-native';
import { router } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { AuthService } from '@/services/authService';
import NewsApiService from '@/services/newsApi';
import { TStory } from '@/types/story';

// NewsResponse type removed as the API returns TStory[] directly

const profileTabs = [
  { id: 'saved', label: 'Saved' },
  { id: 'liked', label: 'Liked' },
  { id: 'following', label: 'Following' },
];

export default function ProfileScreen() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('saved');
  const [savedStories, setSavedStories] = useState<TStory[]>([]);
  const [likedStories, setLikedStories] = useState<TStory[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (user) {
      loadUserContent();
    }
  }, [user, activeTab]);

  const loadUserContent = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const [savedIds, likedIds] = await Promise.all([
        AuthService.getSavedArticles(),
        AuthService.getLikedArticles()
      ]);

      // Get all stories and filter by saved/liked
      // Get all stories and filter by saved/liked
      const allStories = await NewsApiService.getTopHeadlines();
      
      if (activeTab === 'saved') {
        const saved = allStories.filter((story: TStory) => savedIds.includes(story.id));
        setSavedStories(saved);
      } else if (activeTab === 'liked') {
        const liked = allStories.filter((story: TStory) => likedIds.includes(story.id));
        setLikedStories(liked);
      }
    } catch (error) {
      console.error('Error loading user content:', error);
    } finally {
      setLoading(false);
    }
  };

  const [isEditModalVisible, setIsEditModalVisible] = useState(false);
  const [newBio, setNewBio] = useState(user?.bio || '');
  const [newName, setNewName] = useState(user?.name || '');
  const [isUpdating, setIsUpdating] = useState(false);
  const [localAvatar, setLocalAvatar] = useState(user?.avatar || '');
  
  const handleEditProfile = () => {
    setNewBio(user?.bio || '');
    setNewName(user?.name || '');
    setLocalAvatar(user?.avatar || '');
    setIsEditModalVisible(true);
  };

  const pickImage = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Please allow access to your photo library to change your profile picture.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setLocalAvatar(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick an image. Please try again.');
    }
  };

  const takePhoto = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'Please allow camera access to take a photo.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setLocalAvatar(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error taking photo:', error);
      Alert.alert('Error', 'Failed to take a photo. Please try again.');
    }
  };

  const { updateUser } = useAuth();

  const saveProfileChanges = async () => {
    if (!user) return;
    
    try {
      setIsUpdating(true);
      
      // Create updated user object with new name, bio and avatar
      const updatedUser = {
        ...user,
        name: newName.trim(),
        bio: newBio,
        avatar: localAvatar
      };
      
      if (!updatedUser.name) {
        Alert.alert('Error', 'Please enter your name');
        return;
      }
      
      // Update the user in the auth context and AsyncStorage
      await updateUser(updatedUser);
      
      // Close the modal
      setIsEditModalVisible(false);
      
      // Show success message
      Alert.alert('Success', 'Your profile has been updated!');
    } catch (error) {
      console.error('Error updating profile:', error);
      Alert.alert('Error', 'Failed to update profile. Please try again.');
    } finally {
      setIsUpdating(false);
    }
  };

  if (!user) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.title}>Profile</Text>
          <TouchableOpacity 
            style={styles.settingsButton}
            onPress={() => router.push('/settings')}>
            <Settings size={24} color="#FF3B30" />
          </TouchableOpacity>
        </View>

        <View style={styles.loginPrompt}>
          <LogIn size={80} color="#FF3B30" />
          <Text style={styles.loginTitle}>Sign In Required</Text>
          <Text style={styles.loginText}>
            Please sign in to view your profile, saved articles, and personalized content.
          </Text>
          <TouchableOpacity 
            style={styles.loginButton}
            onPress={() => router.push('/auth/sign-in')}>
            <Text style={styles.loginButtonText}>Sign In / Sign Up</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={styles.guestButton}
            onPress={() => router.back()}>
            <Text style={styles.guestButtonText}>Continue as Guest</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const currentStories = activeTab === 'saved' ? savedStories : likedStories;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Profile</Text>
        <TouchableOpacity 
          style={styles.settingsButton}
          onPress={() => router.push('/settings')}>
          <Settings size={24} color="#FF3B30" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.profileSection}>
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: user.avatar || 'https://via.placeholder.com/100' }} 
              style={styles.avatar} 
            />
            <TouchableOpacity style={styles.editButton} onPress={handleEditProfile}>
              <Edit size={20} color="#ffffff" />
            </TouchableOpacity>
          </View>
          
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.bio}>{user.bio || 'No bio yet'}</Text>
        </View>

        <View style={styles.tabsContainer}>
          {profileTabs.map((tab) => (
            <TouchableOpacity
              key={tab.id}
              style={[
                styles.tab,
                activeTab === tab.id && styles.activeTab,
              ]}
              onPress={() => setActiveTab(tab.id)}>
              <Text
                style={[
                  styles.tabText,
                  activeTab === tab.id && styles.activeTabText,
                ]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.storiesSection}>
          {loading ? (
            <Text style={styles.loadingText}>Loading...</Text>
          ) : currentStories.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>
                No {activeTab} articles yet
              </Text>
              <Text style={styles.emptyText}>
                Start exploring stories to build your collection
              </Text>
            </View>
          ) : (
            currentStories.map((story) => (
              <TouchableOpacity 
                key={story.id} 
                style={styles.storyCard}
                onPress={() => router.push(`/article/${story.id}`)}>
                <Image source={{ uri: story.image }} style={styles.storyImage} />
                <View style={styles.storyContent}>
                  <View style={styles.storyHeader}>
                    {story.category && (
                      <View style={[styles.categoryBadge, { backgroundColor: '#3b82f6' }]}>
                        <Text style={styles.categoryText}>{story.category}</Text>
                      </View>
                    )}
                    <Text style={styles.storyTimestamp}>
                      {new Date(story.timestamp).toLocaleDateString()}
                    </Text>
                  </View>
                  <Text style={styles.storyTitle} numberOfLines={2}>
                    {story.title}
                  </Text>
                  {story.summary && (
                    <Text style={styles.storyExcerpt} numberOfLines={2}>
                      {story.summary}
                    </Text>
                  )}
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>

      {/* Edit Profile Modal */}
      <Modal
        visible={isEditModalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={() => !isUpdating && setIsEditModalVisible(false)}
      >
        <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
          <View style={styles.modalOverlay}>
            <KeyboardAvoidingView 
              behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
              style={styles.modalContentContainer}
              keyboardVerticalOffset={Platform.OS === 'ios' ? 60 : 0}
            >
              <View style={styles.modalContent}>
                <View style={styles.modalHeader}>
                  <Text style={styles.modalTitle}>Edit Profile</Text>
                  <TouchableOpacity 
                    onPress={() => !isUpdating && setIsEditModalVisible(false)}
                    disabled={isUpdating}
                  >
                    <X size={24} color="#374151" />
                  </TouchableOpacity>
                </View>

                <View style={styles.avatarEditContainer}>
                  <Image 
                    source={{ uri: localAvatar || 'https://via.placeholder.com/100' }} 
                    style={styles.avatarLarge} 
                  />
                  <View style={styles.avatarButtons}>
                    <TouchableOpacity 
                      style={[styles.avatarButton, { marginBottom: 10 }]} 
                      onPress={pickImage}
                      disabled={isUpdating}
                    >
                      <ImageIcon size={18} color="#4B5563" style={styles.buttonIcon} />
                      <Text style={styles.avatarButtonText}>Choose Photo</Text>
                    </TouchableOpacity>
                    <TouchableOpacity 
                      style={styles.avatarButton}
                      onPress={takePhoto}
                      disabled={isUpdating}
                    >
                      <Camera size={18} color="#4B5563" style={styles.buttonIcon} />
                      <Text style={styles.avatarButtonText}>Take Photo</Text>
                    </TouchableOpacity>
                  </View>
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Name</Text>
                  <TextInput
                    style={styles.textInput}
                    placeholder="Enter your name"
                    value={newName}
                    onChangeText={setNewName}
                    maxLength={50}
                    editable={!isUpdating}
                  />
                </View>

                <View style={styles.inputContainer}>
                  <Text style={styles.label}>Bio</Text>
                  <TextInput
                    style={styles.bioInput}
                    placeholder="Tell us about yourself..."
                    value={newBio}
                    onChangeText={setNewBio}
                    multiline
                    numberOfLines={4}
                    maxLength={200}
                    textAlignVertical="top"
                    editable={!isUpdating}
                  />
                  <Text style={styles.charCount}>{newBio.length}/200</Text>
                </View>

                <View style={styles.modalButtons}>
                  <TouchableOpacity 
                    style={[styles.button, styles.cancelButton]} 
                    onPress={() => !isUpdating && setIsEditModalVisible(false)}
                    disabled={isUpdating}
                  >
                    <Text style={styles.cancelButtonText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity 
                    style={[styles.button, styles.saveButton, isUpdating && styles.disabledButton]} 
                    onPress={saveProfileChanges}
                    disabled={isUpdating}
                  >
                    {isUpdating ? (
                      <ActivityIndicator color="#ffffff" />
                    ) : (
                      <Text style={styles.saveButtonText}>Save Changes</Text>
                    )}
                  </TouchableOpacity>
                </View>
              </View>
            </KeyboardAvoidingView>
          </View>
        </TouchableWithoutFeedback>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
    width: '100%',
  },
  modalContentContainer: {
    width: '100%',
    maxWidth: 500,
    padding: 20,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    width: '100%',
    padding: 20,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 20,
    width: '100%',
    maxWidth: 400,
    alignSelf: 'center',
  },
  avatarContainer: {
    alignSelf: 'center',
    marginBottom: 15,
    position: 'relative',
  },
  editIcon: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#3b82f6',
    borderRadius: 15,
    padding: 5,
  },
  avatarLabel: {
    textAlign: 'center',
    color: '#6b7280',
    marginBottom: 20,
    fontSize: 14,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
    color: '#374151',
  },
  modalButton: {
    flex: 1,
    padding: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#111827',
  },
  avatarEditContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
  },
  avatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f3f4f6',
  },
  avatarButtons: {
    marginLeft: 20,
    flex: 1,
  },
  avatarButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f9fafb',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  buttonIcon: {
    marginRight: 8,
  },
  avatarButtonText: {
    color: '#4b5563',
    fontSize: 14,
    fontWeight: '500',
  },
  inputContainer: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  textInput: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#111827',
    marginBottom: 16,
  },
  bioInput: {
    backgroundColor: '#f9fafb',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    padding: 12,
    textAlignVertical: 'top',
    minHeight: 100,
    fontSize: 16,
    color: '#111827',
  },
  charCount: {
    textAlign: 'right',
    fontSize: 12,
    color: '#9ca3af',
    marginTop: 4,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#f3f4f6',
    marginRight: 8,
  },
  saveButton: {
    backgroundColor: '#FF0000', // Changed to red
    marginLeft: 8,
  },
  disabledButton: {
    opacity: 0.7,
  },
  cancelButtonText: {
    color: '#374151',
    fontWeight: '600',
    fontSize: 16,
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
  },
  settingsButton: {
    padding: 8,
  },
  loginPrompt: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loginTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginTop: 20,
    marginBottom: 12,
  },
  loginText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
  },
  loginButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    marginBottom: 12,
  },
  loginButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  guestButton: {
    padding: 16,
    width: '100%',
    alignItems: 'center',
  },
  guestButtonText: {
    color: '#FF3B30',
    fontSize: 16,
    fontWeight: '600',
  },
  content: {
    flex: 1,
  },
  profileSection: {
    alignItems: 'center',
    padding: 32,
  },

  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
  },
  editButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    backgroundColor: '#1f2937',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ffffff',
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  bio: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
    lineHeight: 20,
    paddingHorizontal: 20,
  },
  tabsContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f3f4f6',
  },
  tab: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginRight: 8,
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: '#1f2937',
  },
  tabText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#6b7280',
  },
  activeTabText: {
    color: '#1f2937',
    fontWeight: '600',
  },
  storiesSection: {
    padding: 20,
  },
  loadingText: {
    textAlign: 'center',
    color: '#6b7280',
    fontSize: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#6b7280',
    textAlign: 'center',
  },
  storyCard: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  storyImage: {
    width: '100%',
    height: 200,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  storyContent: {
    padding: 16,
  },
  storyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  categoryText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  storyTimestamp: {
    fontSize: 12,
    color: '#6b7280',
  },
  storyTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1f2937',
    lineHeight: 22,
    marginBottom: 8,
  },
  storyExcerpt: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  // Discovery Tab Styles
  discoveryContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 16,
  },
  orgsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  orgCard: {
    width: '48%',
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    alignItems: 'center',
  },
  orgLogo: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginBottom: 12,
    backgroundColor: '#f3f4f6',
  },
  orgName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 12,
  },
  followButton: {
    backgroundColor: '#f3f4f6',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    width: '100%',
    alignItems: 'center',
  },
  followButtonText: {
    color: '#374151',
    fontSize: 12,
    fontWeight: '600',
  },
  followingButton: {
    backgroundColor: '#fef2f2',
    borderWidth: 1,
    borderColor: '#fecaca',
  },
  followingButtonText: {
    color: '#dc2626',
  },
});