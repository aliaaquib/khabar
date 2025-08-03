import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Image,
  Alert,
} from 'react-native';
import { ChevronLeft, Share as ShareIcon, Bookmark, Heart, MessageCircle } from 'lucide-react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';
import { AuthService } from '@/services/authService';
import { NewsApiService, TypeMapper } from '@/services/newsApi';
import { Story } from '@/types';

export default function ArticleScreen() {
  const { id, article: articleParam } = useLocalSearchParams();
  const { user } = useAuth();
  const [article, setArticle] = useState<Story | null>(null);
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadArticle = async () => {
      try {
        // First try to use the passed article data
        if (articleParam) {
          try {
            const parsedArticle = typeof articleParam === 'string' ? JSON.parse(articleParam) : articleParam;
            setArticle(parsedArticle);
            setLikesCount(parsedArticle.likes);
            return;
          } catch (e) {
            console.log('Failed to parse article from params');
          }
        }

        // Fallback to fetching by ID if no article data was passed
        setLoading(true);
        const articleData = await NewsApiService.getArticleById(id as string);
        
        if (articleData) {
          const mappedArticle = TypeMapper.articleToStory(articleData);
          setArticle(mappedArticle);
          setLikesCount(mappedArticle.likes);
        } else {
          console.log('Article not found, using fallback');
          const fallbackArticle = generateFallbackArticle(id as string);
          setArticle(fallbackArticle);
          setLikesCount(fallbackArticle.likes);
        }
      } catch (error) {
        console.error('Error loading article:', error);
        const fallbackArticle = generateFallbackArticle(id as string);
        setArticle(fallbackArticle);
        setLikesCount(fallbackArticle.likes);
      } finally {
        setLoading(false);
      }
    };

    loadArticle();
  }, [id, articleParam]);

  useEffect(() => {
    if (user && article) {
      checkLikedAndSaved();
    }
  }, [user, article]);

  const checkLikedAndSaved = async () => {
    if (!user || !article) return;
    
    const [likedArticles, savedArticles] = await Promise.all([
      AuthService.getLikedArticles(),
      AuthService.getSavedArticles()
    ]);
    
    setIsLiked(likedArticles.includes(article.id));
    setIsSaved(savedArticles.includes(article.id));
  };

  const handleLike = async () => {
    if (!user) {
      Alert.alert('Login Required', 'Please login to like articles');
      return;
    }

    if (!article) return;

    try {
      if (isLiked) {
        await AuthService.unlikeArticle(article.id);
        setLikesCount(prev => prev - 1);
      } else {
        await AuthService.likeArticle(article.id);
        setLikesCount(prev => prev + 1);
      }
      setIsLiked(!isLiked);
    } catch (error) {
      Alert.alert('Error', 'Failed to update like status');
    }
  };

  const handleSave = async () => {
    if (!user) {
      Alert.alert('Login Required', 'Please login to save articles');
      return;
    }

    if (!article) return;

    try {
      if (isSaved) {
        await AuthService.unsaveArticle(article.id);
      } else {
        await AuthService.saveArticle(article.id);
      }
      setIsSaved(!isSaved);
    } catch (error) {
      Alert.alert('Error', 'Failed to update save status');
    }
  };

  const handleShare = async () => {
    if (!article) return;
    Alert.alert('Share', 'Sharing is not available in Expo Go. Please use a custom dev build.');
  };

  const handleComment = () => {
    if (!user) {
      Alert.alert('Login Required', 'Please login to comment on articles');
      return;
    }
    Alert.alert('Comments', 'Comment functionality coming soon!');
  };

  const generateFallbackArticle = (id: string): Story => {
    const idString = Array.isArray(id) ? id[0] : id;
    const hash = idString?.split('').reduce((acc: number, char: string) => {
      return acc + char.charCodeAt(0);
    }, 0) || 0;
    
    const categories = ['Technology', 'Sports', 'Finance', 'Politics', 'Culture', 'Health'];
    const category = categories[hash % categories.length];
    
    return {
      id: idString,
      title: `${category} News: Latest Updates and Analysis`,
      excerpt: `Comprehensive coverage of the latest ${category.toLowerCase()} developments and their impact on global markets and communities.`,
      image: `https://picsum.photos/800/400?random=${idString}`,
      category: category,
      categoryColor: category === 'Technology' ? '#3b82f6' : 
                    category === 'Sports' ? '#ef4444' : 
                    category === 'Finance' ? '#10b981' : 
                    category === 'Politics' ? '#f59e0b' : 
                    category === 'Culture' ? '#8b5cf6' : '#6b7280',
      timestamp: new Date().toISOString(),
      likes: Math.floor(Math.random() * 200) + 50,
      comments: Math.floor(Math.random() * 100) + 20,
      shares: Math.floor(Math.random() * 80) + 15,
      content: `This comprehensive article covers the latest developments in ${category}. 

**Key Highlights:**
- Breaking news and expert analysis
- Industry insights and market trends
- Expert opinions and future projections
- Impact on global communities and markets

**Detailed Analysis:**
The ${category.toLowerCase()} sector continues to evolve rapidly, with new developments emerging daily. This article provides in-depth coverage of the most significant events, offering readers valuable insights into current trends and future implications.

**Looking Ahead:**
Experts predict continued growth and innovation in this space, with potential impacts across multiple industries and communities worldwide.`,
      author: 'Senior Reporter',
      readTime: '5 min',
    };
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading article...</Text>
        </View>
      </SafeAreaView>
    );
  }

  if (!article) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Article not found</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => router.back()}>
          <ChevronLeft size={24} color="#374151" />
        </TouchableOpacity>
        
        <View style={styles.headerActions}>
          <TouchableOpacity style={styles.headerButton} onPress={handleShare}>
            <ShareIcon size={24} color="#374151" />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerButton} onPress={handleSave}>
            <Bookmark 
              size={24} 
              color={isSaved ? "#3b82f6" : "#374151"}
              fill={isSaved ? "#3b82f6" : "none"}
            />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>
          {article.title}
        </Text>
        
        <Text style={styles.date}>{article.timestamp}</Text>
        
        <Image 
          source={{ uri: article.image }} 
          style={styles.heroImage} 
        />
        
        <View style={styles.articleContent}>
          <Text style={styles.subtitle}>
            {article.excerpt}
          </Text>
          
          <Text style={styles.body}>
            {article.content || article.excerpt}
          </Text>
        </View>
        
        <View style={styles.actions}>
          <TouchableOpacity style={styles.actionButton} onPress={handleLike}>
            <Heart 
              size={24} 
              color={isLiked ? "#ef4444" : "#6b7280"} 
              fill={isLiked ? "#ef4444" : "none"}
            />
            <Text style={styles.actionText}>{likesCount}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleComment}>
            <MessageCircle size={24} color="#6b7280" />
            <Text style={styles.actionText}>{article.comments}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton} onPress={handleShare}>
            <ShareIcon size={24} color="#6b7280" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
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
  backButton: {
    padding: 8,
    marginLeft: -8,
  },
  headerActions: {
    flexDirection: 'row',
  },
  headerButton: {
    padding: 8,
    marginLeft: 8,
  },
  content: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6b7280',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 18,
    color: '#ef4444',
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
    lineHeight: 36,
    paddingHorizontal: 20,
    paddingTop: 20,
    marginBottom: 12,
  },
  date: {
    fontSize: 14,
    color: '#6b7280',
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  heroImage: {
    width: '100%',
    height: 250,
    marginBottom: 24,
  },
  articleContent: {
    paddingHorizontal: 20,
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    fontStyle: 'italic',
    marginBottom: 20,
    lineHeight: 24,
  },
  body: {
    fontSize: 16,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 20,
  },
  actions: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 24,
    borderTopWidth: 1,
    borderTopColor: '#f3f4f6',
    marginTop: 20,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 32,
  },
  actionText: {
    fontSize: 16,
    color: '#6b7280',
    marginLeft: 8,
    fontWeight: '500',
  },
});