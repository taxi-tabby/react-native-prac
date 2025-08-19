import { useAuth } from '@/hooks/useAuth';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function MainHomeScreen() {
  const { user, logout, isLoggedIn } = useAuth();

  const handleLogout = () => {
    console.log('로그아웃 버튼 클릭됨');
    logout();
    console.log('로그아웃 함수 호출 완료');
    // Stack.Protected가 자동으로 라우팅 처리
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>환영합니다!</Text>
        <Text style={styles.subtitle}>로그인 성공</Text>
        
        {/* 디버그용: isLoggedIn 상태 표시 */}
        <View style={styles.debugContainer}>
          <Text style={styles.debugText}>isLoggedIn: {isLoggedIn ? 'true' : 'false'}</Text>
        </View>
        
        {user && (
          <View style={styles.userInfo}>
            <Text style={styles.userText}>사용자: {user.name}</Text>
            <Text style={styles.userText}>이메일: {user.email}</Text>
          </View>
        )}

        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutButtonText}>로그아웃</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 18,
    color: '#666',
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
  debugContainer: {
    backgroundColor: '#fff3cd',
    padding: 12,
    borderRadius: 8,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#ffeaa7',
    width: '100%',
  },
  debugText: {
    fontSize: 14,
    color: '#856404',
    textAlign: 'center',
    fontWeight: '600',
  },
});
