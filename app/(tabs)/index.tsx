import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, ScrollView, SafeAreaView, Modal, Image, ActivityIndicator, Alert } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { Compass, Search, LayoutGrid, X, AlertCircle } from 'lucide-react-native';
import NewStoryCard from '../../components/NewStoryCard';
import { TStory } from '../../types/story';
import NewsApiService from '../../services/newsApi';


const categories = [
    { key: 'trending', name: 'Trending' },
    { key: 'politics', name: 'Politics' },
    { key: 'sports', name: 'Sports' },
    { key: 'culture', name: 'Entertainment' },
    { key: 'finance', name: 'Finance' },
    { key: 'technology', name: 'Technology' },
];

const NewsHeader = () => {
  const router = useRouter();
  
  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity onPress={() => router.push('/discovery')}>
        <Compass size={28} color="#555" />
      </TouchableOpacity>
      <TouchableOpacity style={styles.gridButton}>
        <LayoutGrid size={28} color="#fff" />
      </TouchableOpacity>
      <Link href="/search" asChild>
        <TouchableOpacity>
          <Search size={28} color="#555" />
        </TouchableOpacity>
      </Link>
    </View>
  );
};

const CategoryFilters = ({ selected, setSelected }: { selected: string, setSelected: (category: string) => void }) => (
  <View style={styles.categoryContainer}>
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {categories.map(category => (
        <TouchableOpacity
          key={category.key}
          style={[styles.categoryChip, selected === category.key && styles.selectedCategoryChip]}
          onPress={() => setSelected(category.key)}
        >
          <Text style={[styles.categoryChipText, selected === category.key && styles.selectedCategoryChipText]}>
            {category.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  </View>
);

const NewsScreen = () => {
  const [selectedCategory, setSelectedCategory] = useState('trending');
  const [stories, setStories] = useState<TStory[]>([]);
  const [selectedStory, setSelectedStory] = useState<TStory | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [rateLimitExceeded, setRateLimitExceeded] = useState(false);
  const [rateLimitResetTime, setRateLimitResetTime] = useState<Date | null>(null);
  const router = useRouter();

  // Initialize rate limit info when component mounts
  useEffect(() => {
    const initialize = async () => {
      try {
        await NewsApiService.initRateLimit();
      } catch (error) {
        console.error('Error initializing rate limit:', error);
      }
    };
    
    initialize();
  }, []);

  const fetchNews = useCallback(async (forceRefresh = false) => {
    try {
      setError(null);
      const stories = await NewsApiService.getTopHeadlines(selectedCategory, 'en', 1, forceRefresh);
      setStories(stories);
      setRateLimitExceeded(false);
      setRateLimitResetTime(null);
      return stories;
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'Failed to fetch news';
      
      if (errorMessage.includes('rate limit exceeded')) {
        setRateLimitExceeded(true);
        // Extract reset time from error message if available
        const resetMatch = errorMessage.match(/try again in (\d+) hours/);
        if (resetMatch) {
          const hours = parseInt(resetMatch[1], 10);
          const resetTime = new Date();
          resetTime.setHours(resetTime.getHours() + hours);
          setRateLimitResetTime(resetTime);
        }
      }
      
      setError(errorMessage);
      console.error('Fetch error:', e);
      return [];
    }
  }, [selectedCategory]);

  // Handle pull-to-refresh
  const handleRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      await fetchNews(true); // Force refresh from API
    } finally {
      setIsRefreshing(false);
    }
  }, [fetchNews]);

  // Initial data load and setup auto-refresh
  useEffect(() => {
    setLoading(true);
    
    const loadInitialData = async () => {
      await fetchNews();
      setLoading(false);
    };
    
    loadInitialData();
    
    // Setup auto-refresh every 30 minutes, but only if we have remaining requests
    const refreshInterval = setInterval(() => {
      if (!rateLimitExceeded) {
        console.log('Auto-refreshing news...');
        fetchNews().catch(console.error);
      } else {
        console.log('Skipping auto-refresh: Rate limit exceeded');
      }
    }, 30 * 60 * 1000); // 30 minutes
    
    return () => {
      clearInterval(refreshInterval);
    };
  }, [fetchNews]);

  const onRefresh = useCallback(async () => {
    setIsRefreshing(true);
    try {
      // Force refresh by bypassing cache
      const stories = await NewsApiService.getTopHeadlines(selectedCategory, 'en', 1, true);
      setStories(stories);
    } catch (e) {
      console.error('Refresh failed:', e);
    } finally {
      setIsRefreshing(false);
    }
  }, [selectedCategory]);

  const handleFullCoverage = (story: TStory) => {
    router.push({
      pathname: '/full-coverage',
      params: { ...story },
    });
  };

  const renderStory = useCallback(({ item }: { item: TStory }) => (
    <NewStoryCard 
      story={item} 
      onPress={() => setSelectedStory(item)} 
      onFullCoveragePress={() => handleFullCoverage(item)}
    />
  ), [router]);

  return (
    <SafeAreaView style={styles.container}>
      <NewsHeader />
      <CategoryFilters selected={selectedCategory} setSelected={setSelectedCategory} />
      
      {error ? (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : (
        <FlatList
            data={stories}
            renderItem={renderStory}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContentContainer}
            showsVerticalScrollIndicator={false}
            onRefresh={onRefresh}
            refreshing={isRefreshing}
        />
      )}

      <Modal
        animationType="slide"
        transparent={false}
        visible={selectedStory !== null}
        onRequestClose={() => {
          setSelectedStory(null);
        }}>
        <SafeAreaView style={styles.modalContainer}>
            <View style={styles.modalHeader}>
                <TouchableOpacity onPress={() => setSelectedStory(null)}>
                    <X size={30} color="#333" />
                </TouchableOpacity>
            </View>
            {selectedStory && (
                <ScrollView>
                    <Image source={{ uri: selectedStory.image }} style={styles.modalImage} />
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>{selectedStory.title}</Text>
                        <Text style={styles.modalPublisher}>{selectedStory.publisher} - {selectedStory.timestamp}</Text>
                        <Text style={styles.modalSummary}>{selectedStory.summary}</Text>
                    </View>
                </ScrollView>
            )}
        </SafeAreaView>
      </Modal>

    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    backgroundColor: '#fff',
  },
  gridButton: {
    backgroundColor: '#E53935',
    padding: 12,
    borderRadius: 12,
  },
  categoryContainer: {
    paddingVertical: 10,
    backgroundColor: '#fff',
    paddingLeft: 16,
  },
  categoryChip: {
    backgroundColor: '#eee',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
    opacity: 0.6,
  },
  selectedCategoryChip: {
    backgroundColor: '#E53935',
    opacity: 1,
  },
  categoryChipText: {
    color: '#333',
    fontWeight: '500',
  },
  selectedCategoryChipText: {
    color: '#fff',
  },
  listContentContainer: {
    paddingBottom: 20,
  },
  loader: {
    marginTop: 50,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    backgroundColor: '#fff',
  },
  errorBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    backgroundColor: '#ffebee',
    marginHorizontal: 16,
    marginTop: 8,
    borderRadius: 8,
  },
  errorTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#c62828',
    marginBottom: 12,
    textAlign: 'center',
  },
  errorText: {
    color: '#c62828',
    marginLeft: 8,
    flex: 1,
  },
  errorIcon: {
    marginBottom: 16,
  },
  errorIconSmall: {
    marginRight: 8,
  },
  retryButton: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 32,
    backgroundColor: '#1e88e5',
    borderRadius: 8,
  },
  inlineRetryButton: {
    marginLeft: 8,
    padding: 4,
  },
  retryButtonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#333',
    marginTop: 16,
  },
  // Modal Styles
  modalContainer: {
      flex: 1,
  },
  modalHeader: {
      alignItems: 'flex-end',
      padding: 10,
  },
  modalImage: {
      width: '100%',
      height: 250,
  },
  modalContent: {
      padding: 20,
  },
  modalTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 10,
  },
  modalPublisher: {
      fontSize: 14,
      color: '#666',
      marginBottom: 20,
  },
  modalSummary: {
      fontSize: 16,
      lineHeight: 24,
  }
});

export default NewsScreen;
