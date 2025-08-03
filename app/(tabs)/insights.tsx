import React, { useState, useRef } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  ImageBackground, 
  TouchableOpacity, 
  StatusBar, 
  Platform, 
  FlatList, 
  ViewStyle, 
  TextStyle, 
  ImageStyle,
  Dimensions,
  PanResponder,
  ScrollView
} from 'react-native';
import { Bookmark, Share2, ChevronDown, MessageSquare, MoreHorizontal, ChevronUp } from 'lucide-react-native';
import { LinearGradient } from 'expo-linear-gradient';

// Types
type Page = {
  id: string;
  title: string;
  content: string;
  image: string;
};

type Insight = {
  id: string;
  title: string;
  subtitle: string;
  pages: Page[];
};

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Enhanced sample data for insights with more content and pages
const insights: Insight[] = [
  {
    id: '1',
    title: 'Samosa',
    subtitle: 'The Indian snack with a surprising origin story',
    pages: [
      {
        id: '1-1',
        title: 'Origins of Samosa',
        content: 'The samosa isn\'t originally from India. This beloved snack traces its roots to the Middle East, where it was known as "sambosa." It was brought to the Indian subcontinent by traders in the 13th or 14th century.',
        image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      },
      {
        id: '1-2',
        title: 'Evolution in India',
        content: 'The original samosa was a fried pastry filled with spiced meats, nuts, and dried fruits. In India, it evolved to include local ingredients like potatoes, peas, and aromatic spices we associate with samosas today.',
        image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      },
      {
        id: '1-3',
        title: 'Cultural Significance',
        content: 'Samosas became a staple in Indian cuisine, especially during festivals and special occasions. Each region developed its own variation, from the spicy Punjabi version to the sweet Gujarati version.',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      }
    ]
  },
  {
    id: '2',
    title: 'Chai',
    subtitle: 'The global journey of India\'s favorite drink',
    pages: [
      {
        id: '2-1',
        title: 'Chinese Origins',
        content: 'While chai is deeply associated with India, tea originated in China. The British introduced tea to India in the 19th century as part of their colonial enterprise.',
        image: 'https://images.unsplash.com/photo-1568649929103-28ff82aed6c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      },
      {
        id: '2-2',
        title: 'Indian Adaptation',
        content: 'The word "chai" means "tea" in many languages. What\'s called "chai tea" in the West is known as "masala chai" in India, referring to the spiced version with cardamom, ginger, and cinnamon.',
        image: 'https://images.unsplash.com/photo-1568649929192-28c3c5a87d49?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      },
      {
        id: '2-3',
        title: 'Cultural Impact',
        content: 'Chai is more than a drink in India - it\'s a social ritual. From street-side stalls to homes, the preparation and sharing of chai is an integral part of daily life.',
        image: 'https://images.unsplash.com/photo-1584034259595-25d5b060317a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      }
    ]
  },
  {
    id: '3',
    title: 'Biryani',
    subtitle: 'A royal dish with many variations',
    pages: [
      {
        id: '3-1',
        title: 'Persian Roots',
        content: 'Biryani originated in Persia and was brought to India by the Mughals. The name comes from the Persian word "birian" meaning "fried before cooking."',
        image: 'https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      },
      {
        id: '3-2',
        title: 'Regional Varieties',
        content: 'From the fragrant Awadhi biryani to the spicy Hyderabadi version, each region of India has its own take on this beloved dish, varying in spices, meat, and cooking style.',
        image: 'https://images.unsplash.com/photo-1633945274418-c60a1f62d5a4?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      }
    ]
  },
  {
    id: '4',
    title: 'Dosa',
    subtitle: 'South India\'s crispy delight',
    pages: [
      {
        id: '4-1',
        title: 'Ancient Origins',
        content: 'Dosa has been mentioned in ancient Tamil literature dating back to the 1st century CE, making it one of the oldest prepared foods in history.',
        image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      },
      {
        id: '4-2',
        title: 'Modern Variations',
        content: 'From the classic masala dosa to innovative versions like cheese dosa and chocolate dosa, this versatile dish continues to evolve while staying true to its roots.',
        image: 'https://images.unsplash.com/photo-1584034259595-25d5b060317a?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      }
    ]
  },
  {
    id: '5',
    title: 'Gulab Jamun',
    subtitle: 'India\'s sweet obsession',
    pages: [
      {
        id: '5-1',
        title: 'Persian Connection',
        content: 'Gulab Jamun has its roots in a Persian dessert called "luqmat al-qadi." The modern version was developed in medieval India during the Mughal era.',
        image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      },
      {
        id: '5-2',
        title: 'Cultural Significance',
        content: 'No Indian festival or celebration is complete without these golden-brown dumplings soaked in sugar syrup. They symbolize celebration and joy in Indian culture.',
        image: 'https://images.unsplash.com/photo-1606041008027-472dfb5e530f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80'
      }
    ]
  }
];

export default function InsightsScreen() {
  const [currentInsightIndex, setCurrentInsightIndex] = useState(0);
  const [currentPageIndex, setCurrentPageIndex] = useState(0);
  const [bookmarked, setBookmarked] = useState(false);
  
  const flatListRef = useRef<FlatList>(null);
  const pageRefs = useRef<{[key: string]: any}>({});
  
  // Safely get current insight and page with fallbacks
  const currentInsight = insights?.[currentInsightIndex] || insights?.[0] || {
    id: 'fallback',
    title: 'No Insights Available',
    subtitle: 'Check back later for new insights',
    pages: [{
      id: 'fallback-page',
      title: 'Welcome to Insights',
      content: 'There are currently no insights available. Please check back later for updates.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
    }]
  };
  
  const currentPage = currentInsight?.pages?.[currentPageIndex] || currentInsight?.pages?.[0] || {
    id: 'fallback-page',
    title: 'Welcome to Insights',
    content: 'There are currently no insights available. Please check back later for updates.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80'
  };
  
  // Handle vertical swipe (change insight)
  const handleVerticalSwipe = (direction: 'up' | 'down') => {
    if (direction === 'up' && currentInsightIndex < insights.length - 1) {
      setCurrentInsightIndex(prev => prev + 1);
      setCurrentPageIndex(0);
    } else if (direction === 'down' && currentInsightIndex > 0) {
      setCurrentInsightIndex(prev => prev - 1);
      setCurrentPageIndex(0);
    }
  };

  // Handle horizontal swipe (change page within insight)
  const handleHorizontalSwipe = (direction: 'left' | 'right') => {
    if (!currentInsight) return;
    
    if (direction === 'left' && currentPageIndex < currentInsight.pages.length - 1) {
      setCurrentPageIndex(prev => prev + 1);
      // Scroll to the next page
      if (pageRefs.current[currentInsightIndex]) {
        pageRefs.current[currentInsightIndex].scrollToIndex({
          index: currentPageIndex + 1,
          animated: true
        });
      }
    } else if (direction === 'right' && currentPageIndex > 0) {
      setCurrentPageIndex(prev => prev - 1);
      // Scroll to the previous page
      if (pageRefs.current[currentInsightIndex]) {
        pageRefs.current[currentInsightIndex].scrollToIndex({
          index: currentPageIndex - 1,
          animated: true
        });
      }
    }
  };
  
  // Pan responder for vertical swipes (insight navigation)
  const verticalPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Only respond to vertical swipes
        const { dx, dy } = gestureState;
        return Math.abs(dy) > Math.abs(dx * 3);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (Math.abs(gestureState.dy) > 50) {
          if (gestureState.dy < 0) {
            handleVerticalSwipe('up');
          } else {
            handleVerticalSwipe('down');
          }
        }
      },
    })
  ).current;
  
  // Pan responder for horizontal swipes (page navigation)
  const horizontalPanResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: (_, gestureState) => {
        // Only respond to horizontal swipes
        const { dx, dy } = gestureState;
        return Math.abs(dx) > Math.abs(dy * 3);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (Math.abs(gestureState.dx) > 50) {
          if (gestureState.dx < 0) {
            handleHorizontalSwipe('left');
          } else {
            handleHorizontalSwipe('right');
          }
        }
      },
    })
  ).current;

  const toggleBookmark = () => {
    setBookmarked(!bookmarked);
  };

  const handleShare = () => {
    // Implement share functionality
  };

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onPanResponderMove: (_, gestureState) => {
        // Handle pan responder move
      },
      onPanResponderRelease: (_, gestureState) => {
        // Handle pan responder release
      },
    })
  ).current;

  if (!currentInsight || !currentPage) {
    return (
      <View style={styles.container}>
        <Text style={{ color: '#fff' }}>Loading insights...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container} {...panResponder.panHandlers}>
      <StatusBar barStyle="light-content" />
      <ImageBackground
        source={{ uri: currentPage.image }}
        style={styles.fullScreenImage}
        resizeMode="cover"
      >
        <View style={styles.overlay}>
          {/* Top Bar */}
          <View style={styles.topBar}>
            <Text style={styles.insightTitle}>Insights</Text>
            <View style={styles.topIcons}>
              <TouchableOpacity style={styles.iconButton}>
                <MessageSquare size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.iconButton}>
                <MoreHorizontal size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          {/* Content Area */}
          <View style={styles.content}>
            <View>
              <Text style={styles.pageTitle}>
                {currentPage.title}
              </Text>
              <Text style={styles.pageText}>
                {currentPage.content}
              </Text>
              
              {/* Page Indicators */}
              <View style={styles.pageIndicators}>
                {currentInsight.pages.map((_, index) => (
                  <View
                    key={`page-indicator-${index}`}
                    style={[
                      styles.pageDot,
                      currentPageIndex === index && styles.activePageDot,
                    ]}
                  />
                ))}
              </View>
            </View>

            {/* Action Buttons */}
            <View style={styles.actionBar}>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={toggleBookmark}
              >
                <Bookmark 
                  size={24} 
                  color="#fff" 
                  fill={bookmarked ? "#fff" : "transparent"} 
                />
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.actionButton}
                onPress={handleShare}
              >
                <Share2 size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Swipe Hint */}
            <View style={styles.swipeHint}>
              <ChevronDown size={24} color="rgba(255,255,255,0.8)" />
              <Text style={styles.swipeHintText}>Swipe up for next insight</Text>
            </View>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
}

// Define styles with proper TypeScript types
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  } as ViewStyle,
  fullScreenImage: {
    flex: 1,
    width: '100%',
    height: '100%',
  } as ImageStyle,
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  } as ViewStyle,
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    paddingTop: 16,
  } as ViewStyle,
  insightTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '600',
    fontFamily: 'System',
  },
  topIcons: {
    flexDirection: 'row',
    gap: 16,
  } as ViewStyle,
  iconButton: {
    marginLeft: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  headerTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
    paddingBottom: 40,
  } as ViewStyle,
  pageTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  } as TextStyle,
  pageText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    lineHeight: 24,
    marginBottom: 24,
    textShadowColor: 'rgba(0, 0, 0, 0.75)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  } as TextStyle,
  pageIndicators: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  pageDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
  } as ViewStyle,
  activePageDot: {
    width: 24,
    backgroundColor: '#fff',
  } as ViewStyle,
  actionBar: {
    position: 'absolute',
    right: 16,
    bottom: 80,
    alignItems: 'center',
    gap: 16,
  } as ViewStyle,
  actionButton: {
    backgroundColor: 'rgba(0,0,0,0.3)',
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.2)',
  } as ViewStyle,
  swipeHint: {
    position: 'absolute',
    bottom: 40,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  swipeHintText: {
    color: 'rgba(255, 255, 255, 0.8)',
    fontSize: 14,
    marginTop: 8,
  } as TextStyle,
  navigationHint: {
    position: 'absolute',
    bottom: 20,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  insightHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff4d4d',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  logoText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  byText: {
    color: '#666',
    fontSize: 12,
    marginLeft: 8,
  },
  content: {
    flex: 1,
  },
  insightTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
  } as TextStyle,
  insightText: {
    fontSize: 16,
    color: '#e0e0e0',
    lineHeight: 24,
    marginBottom: 24,
  },
  insightImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 24,
  },
  imageGradient: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: '50%',
  },
  paginationContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    marginTop: 16,
  } as ViewStyle,
  paginationDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#333',
    marginHorizontal: 4,
  },
  paginationDotActive: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ff4d4d',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#333',
  },
  actionButton: {
    marginLeft: 20,
  },
  navigationHint: {
    padding: 16,
    alignItems: 'center',
    marginBottom: 16,
  },
  hintText: {
    color: '#666',
    fontSize: 12,
  },
  chevronIcon: {
    marginVertical: 4,
  },
  insightGradient: {
    flex: 1,
    justifyContent: 'flex-end',
    padding: 16,
  },
  insightItemTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  insightItemAuthor: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
});


