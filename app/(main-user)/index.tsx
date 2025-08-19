import { useAuth } from '@/hooks/useAuth';
import { useFocusEffect } from '@react-navigation/native';
import React from 'react';
import { Animated, Dimensions, ScrollView, StatusBar, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width, height } = Dimensions.get('window');

export default function MainHomeScreen() {
  const { user, logout, isLoggedIn } = useAuth();
  const slideAnim = React.useRef(new Animated.Value(0)).current;
  const [currentTime, setCurrentTime] = React.useState(new Date());
  
  // 애니메이션 값들
  const cardScaleAnims = React.useRef(
    Array.from({ length: 4 }, () => new Animated.Value(1))
  ).current;
  const quickActionScaleAnims = React.useRef(
    Array.from({ length: 4 }, () => new Animated.Value(1))
  ).current;

  // 시간 업데이트
  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // 화면이 포커스될 때 슬라이드 인 애니메이션
  useFocusEffect(
    React.useCallback(() => {
      // 초기값 설정 - 슬라이드 애니메이션만 사용
      slideAnim.setValue(-width);
      
      // 약간의 지연 후 애니메이션 시작 (렌더링 완료 보장)
      const timer = setTimeout(() => {
        Animated.spring(slideAnim, {
          toValue: 0,
          useNativeDriver: true,
          tension: 100,
          friction: 8,
        }).start();
      }, 50);

      return () => {
        clearTimeout(timer);
        // 나가는 애니메이션을 더 빠르게 처리
        Animated.timing(slideAnim, {
          toValue: -width,
          duration: 200,
          useNativeDriver: true,
        }).start();
      };
    }, [slideAnim])
  );

  // 터치 애니메이션 핸들러들
  const handleQuickActionPressIn = (index: number) => {
    Animated.spring(quickActionScaleAnims[index], {
      toValue: 0.95,
      useNativeDriver: true,
      tension: 300,
      friction: 10,
    }).start();
  };

  const handleQuickActionPressOut = (index: number) => {
    Animated.spring(quickActionScaleAnims[index], {
      toValue: 1,
      useNativeDriver: true,
      tension: 300,
      friction: 10,
    }).start();
  };

  const handleProductPressIn = (index: number) => {
    Animated.spring(cardScaleAnims[index], {
      toValue: 0.98,
      useNativeDriver: true,
      tension: 300,
      friction: 10,
    }).start();
  };

  const handleProductPressOut = (index: number) => {
    Animated.spring(cardScaleAnims[index], {
      toValue: 1,
      useNativeDriver: true,
      tension: 300,
      friction: 10,
    }).start();
  };

  const quickActions = [
    { id: 1, title: '주문 내역', icon: '📦', color: '#007AFF', bg: '#E8F2FF' },
    { id: 2, title: '찜한 상품', icon: '❤️', color: '#FF3B30', bg: '#FFE8E6' },
    { id: 3, title: '알림 설정', icon: '🔔', color: '#FF9500', bg: '#FFF2E6' },
    { id: 4, title: '고객센터', icon: '🎧', color: '#34C759', bg: '#E8F7EB' },
  ];

  const categories = [
    { id: 1, name: 'Fashion', icon: '👔', count: '2.1k+ items' },
    { id: 2, name: 'Tech', icon: '📱', count: '850+ items' },
    { id: 3, name: 'Home', icon: '🏠', count: '1.5k+ items' },
    { id: 4, name: 'Beauty', icon: '💄', count: '950+ items' },
    { id: 5, name: 'Sports', icon: '⚽', count: '720+ items' },
    { id: 6, name: 'Books', icon: '📚', count: '1.2k+ items' },
  ];

  const featuredProducts = [
    {
      id: 1,
      name: 'iPhone 15 Pro',
      price: '₩1,550,000',
      originalPrice: '₩1,690,000',
      discount: '8%',
      image: '📱',
      rating: 4.9,
      reviews: 1247,
      tag: 'Best Seller'
    },
    {
      id: 2,
      name: 'MacBook Air M3',
      price: '₩1,390,000',
      originalPrice: '₩1,590,000',
      discount: '13%',
      image: '💻',
      rating: 4.8,
      reviews: 892,
      tag: 'Editor\'s Choice'
    },
    {
      id: 3,
      name: 'AirPods Pro',
      price: '₩359,000',
      originalPrice: '₩399,000',
      discount: '10%',
      image: '🎧',
      rating: 4.7,
      reviews: 2134,
      tag: 'New Arrival'
    }
  ];

  const getGreeting = () => {
    const hour = currentTime.getHours();
    if (hour < 12) return '좋은 아침이에요';
    if (hour < 18) return '즐거운 오후에요';
    return '편안한 저녁이에요';
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <Animated.View style={[
        styles.animatedContainer,
        { 
          transform: [{ translateX: slideAnim }]
        }
      ]}>
        <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
        <ScrollView 
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContainer}
        >
          {/* 현대적인 헤더 */}
          <View style={styles.modernHeader}>
            <View style={styles.headerTop}>
              <View style={styles.timeContainer}>
                <Text style={styles.timeText}>{formatTime(currentTime)}</Text>
                <View style={styles.liveDot} />
              </View>
              <TouchableOpacity 
                style={styles.profileButton}
                activeOpacity={0.8}
              >
                <View style={styles.profileAvatar}>
                  <Text style={styles.profileInitial}>
                    {user?.name?.charAt(0) || 'U'}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            
            <View style={styles.greetingSection}>
              <Text style={styles.greetingText}>{getGreeting()}</Text>
              <Text style={styles.userName}>{user?.name || 'Member'}님</Text>
            </View>

            {/* 검색 바 */}
            <TouchableOpacity style={styles.searchContainer} activeOpacity={0.7}>
              <Text style={styles.searchIcon}>🔍</Text>
              <Text style={styles.searchPlaceholder}>무엇을 찾고 있나요?</Text>
            </TouchableOpacity>
          </View>

          {/* 빠른 액션 */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>빠른 액션</Text>
            </View>
            <View style={[styles.quickActionsGrid, styles.quickActionsContainer]}>
              {quickActions.map((action, index) => (
                <Animated.View
                  key={action.id}
                  style={{
                    transform: [{ scale: quickActionScaleAnims[index] }]
                  }}
                >
                  <TouchableOpacity 
                    style={styles.quickActionItem}
                    onPressIn={() => handleQuickActionPressIn(index)}
                    onPressOut={() => handleQuickActionPressOut(index)}
                    activeOpacity={1}
                  >
                    <View style={[styles.quickActionIcon, { backgroundColor: action.bg }]}>
                      <Text style={[styles.quickActionEmoji, { color: action.color }]}>
                        {action.icon}
                      </Text>
                    </View>
                    <Text style={styles.quickActionText}>{action.title}</Text>
                  </TouchableOpacity>
                </Animated.View>
              ))}
            </View>
          </View>

          {/* 카테고리 */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>카테고리</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>전체보기</Text>
              </TouchableOpacity>
            </View>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.categoriesScrollContainer}
              style={styles.categoriesScrollView}
            >
              <View style={styles.categoriesContainer}>
                {categories.map((category) => (
                  <TouchableOpacity key={category.id} style={styles.categoryCard}>
                    <View style={styles.categoryIcon}>
                      <Text style={styles.categoryEmoji}>{category.icon}</Text>
                    </View>
                    <Text style={styles.categoryName}>{category.name}</Text>
                    <Text style={styles.categoryCount}>{category.count}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>

          {/* 추천 상품 */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>추천 상품</Text>
              <TouchableOpacity>
                <Text style={styles.seeAllText}>전체보기</Text>
              </TouchableOpacity>
            </View>
            
            {featuredProducts.map((product, index) => (
              <Animated.View
                key={product.id}
                style={{
                  transform: [{ scale: cardScaleAnims[index] }]
                }}
              >
                <TouchableOpacity 
                  style={styles.productCard}
                  onPressIn={() => handleProductPressIn(index)}
                  onPressOut={() => handleProductPressOut(index)}
                  activeOpacity={1}
                >
                  <View style={styles.productContent}>
                    <View style={styles.productImage}>
                      <Text style={styles.productEmoji}>{product.image}</Text>
                      <View style={styles.productTag}>
                        <Text style={styles.productTagText}>{product.tag}</Text>
                      </View>
                    </View>
                    
                    <View style={styles.productInfo}>
                      <Text style={styles.productName}>{product.name}</Text>
                      
                      <View style={styles.ratingContainer}>
                        <Text style={styles.starIcon}>⭐</Text>
                        <Text style={styles.ratingText}>{product.rating}</Text>
                        <Text style={styles.reviewsText}>({product.reviews})</Text>
                      </View>
                      
                      <View style={styles.priceContainer}>
                        <Text style={styles.price}>{product.price}</Text>
                        <Text style={styles.originalPrice}>{product.originalPrice}</Text>
                        <View style={styles.discountBadge}>
                          <Text style={styles.discountText}>{product.discount}</Text>
                        </View>
                      </View>
                    </View>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {/* 하단 여백 */}
          <View style={styles.bottomSpace} />
        </ScrollView>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  animatedContainer: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  scrollContainer: {
    paddingBottom: 100,
    backgroundColor: '#FAFAFA',
  },

  // 헤더 스타일
  modernHeader: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
    elevation: 8,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  liveDot: {
    width: 6,
    height: 6,
    backgroundColor: '#34C759',
    borderRadius: 3,
    marginLeft: 8,
  },
  profileButton: {
    padding: 2,
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  profileAvatar: {
    width: 40,
    height: 40,
    backgroundColor: '#007AFF',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E8F2FF',
  },
  profileInitial: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  greetingSection: {
    marginBottom: 20,
  },
  greetingText: {
    fontSize: 16,
    color: '#666666',
    marginBottom: 4,
  },
  userName: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#E8E9EA',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
    // 배경색을 강제로 보장
    overflow: 'hidden',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 12,
    opacity: 0.6,
  },
  searchPlaceholder: {
    fontSize: 16,
    color: '#999999',
    flex: 1,
  },

  // 섹션 스타일
  section: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingHorizontal: 20, // 헤더에만 좌우 패딩
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A1A',
    letterSpacing: -0.5,
  },
  seeAllText: {
    fontSize: 14,
    color: '#007AFF',
    fontWeight: '600',
  },

  // 빠른 액션 스타일
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  quickActionsContainer: {
    paddingVertical: 8, // 상하 패딩으로 그림자 영역 확보
    paddingHorizontal: 20, // 좌우 패딩으로 그림자 영역 확보 (다른 섹션과 일치)
  },
  quickActionItem: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 2, // 패딩이 늘어났으므로 마진 줄임
  },
  quickActionIcon: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  quickActionEmoji: {
    fontSize: 24,
  },
  quickActionText: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    fontWeight: '500',
  },

  // 카테고리 스타일
  categoriesScrollView: {
    paddingVertical: 8, // 상하 패딩으로 그림자 영역 확보
  },
  categoriesScrollContainer: {
    paddingHorizontal: 20, // 좌우 패딩으로 그림자 영역 확보
    paddingVertical: 8, // 추가 상하 패딩
  },
  categoriesContainer: {
    flexDirection: 'row',
  },
  categoryCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 16,
    marginRight: 12,
    width: 110,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: '#F0F0F0',
  },
  categoryIcon: {
    width: 52,
    height: 52,
    backgroundColor: '#F8F9FA',
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryEmoji: {
    fontSize: 22,
  },
  categoryName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 11,
    color: '#999999',
    fontWeight: '500',
  },

  // 상품 카드 스타일
  productCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 16,
    elevation: 8,
    borderWidth: 1,
    borderColor: '#F5F5F5',
  },
  productContent: {
    flexDirection: 'row',
    padding: 20,
  },
  productImage: {
    width: 88,
    height: 88,
    backgroundColor: '#F8F9FA',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  productEmoji: {
    fontSize: 32,
  },
  productTag: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#FF3B30',
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 4,
    shadowColor: '#FF3B30',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  productTagText: {
    color: '#FFFFFF',
    fontSize: 9,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  productInfo: {
    flex: 1,
    justifyContent: 'space-between',
  },
  productName: {
    fontSize: 17,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  starIcon: {
    fontSize: 14,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    marginRight: 4,
  },
  reviewsText: {
    fontSize: 13,
    color: '#999999',
    fontWeight: '500',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  price: {
    fontSize: 19,
    fontWeight: '800',
    color: '#1A1A1A',
    marginRight: 8,
    letterSpacing: -0.5,
  },
  originalPrice: {
    fontSize: 14,
    color: '#999999',
    textDecorationLine: 'line-through',
    marginRight: 8,
    fontWeight: '500',
  },
  discountBadge: {
    backgroundColor: '#E8F2FF',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: '#CCE7FF',
  },
  discountText: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: '700',
    letterSpacing: 0.3,
  },

  bottomSpace: {
    height: 20,
  },
});
