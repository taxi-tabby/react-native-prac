import { useAuth } from '@/hooks/useAuth';
import { StyleSheet, Text, TouchableOpacity, View, Animated, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useFocusEffect } from '@react-navigation/native';
import React from 'react';

const { width } = Dimensions.get('window');

export default function ProfileScreen() {
  const { user, logout } = useAuth();
  const slideAnim = React.useRef(new Animated.Value(0)).current;

  // 화면이 포커스될 때 슬라이드 인 애니메이션
  useFocusEffect(
    React.useCallback(() => {
      // 처음에는 오른쪽에서 시작 (profile은 오른쪽에서 왼쪽으로)
      slideAnim.setValue(width);
      
      // 약간의 지연 후 애니메이션 시작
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
        // 화면을 떠날 때 오른쪽으로 슬라이드 아웃 (profile -> home이므로 오른쪽으로)
        Animated.timing(slideAnim, {
          toValue: width,
          duration: 200,
          useNativeDriver: true,
        }).start();
      };
    }, [slideAnim])
  );

  const handleLogout = () => {
    logout();
  };

  return (
    <SafeAreaView style={styles.container} edges={['top', 'left', 'right']}>
      <Animated.View style={[
        styles.animatedContainer,
        { 
          transform: [{ translateX: slideAnim }]
        }
      ]}>
        <View style={styles.content}>
        <Text style={styles.title}>프로필</Text>
        
        {user && (
          <View style={styles.userInfo}>
            <Text style={styles.userText}>이름: {user.name}</Text>
            <Text style={styles.userText}>이메일: {user.email}</Text>
          </View>
        )}

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>로그아웃</Text>
        </TouchableOpacity>
      </View>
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
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
    backgroundColor: '#FAFAFA',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 32,
  },
  userInfo: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 8,
    marginBottom: 32,
    width: '100%',
  },
  userText: {
    fontSize: 16,
    color: '#333',
    marginBottom: 8,
  },
  logoutButton: {
    backgroundColor: '#FF3B30',
    paddingHorizontal: 32,
    paddingVertical: 12,
    borderRadius: 8,
  },
  logoutButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
