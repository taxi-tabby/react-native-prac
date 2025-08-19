import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';

interface User {
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // 로그인 상태 변경 시 자동 네비게이션
  useEffect(() => {
    if (user) {
      // 로그인 성공 -> 메인 화면으로
      console.log('로그인 성공, 메인 화면으로 이동해야함');
    //   router.replace('/(main-user)');
    } else {
      // 로그아웃 -> 로그인 화면으로
      console.log('로그아웃, 로그인 화면으로 이동해야함');
    //   router.replace('/(auth)');
    }
  }, [user]);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    
    try {
      // 테스트 계정 확인
      if (email === 'test' && password === '1234') {
        // 실제로는 API 호출을 시뮬레이션
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setUser({
          email: 'test@example.com',
          name: '테스트 사용자'
        });
        
        setIsLoading(false);
        return true;
      } else {
        // 잘못된 계정
        await new Promise(resolve => setTimeout(resolve, 1000));
        setIsLoading(false);
        return false;
      }
    } catch (error) {
      setIsLoading(false);
      return false;
    }
  };

  const logout = () => {
    console.log('logout 함수 호출됨');
    console.log('로그아웃 전 user:', user);
    setUser(null);
    console.log('setUser(null) 완료');
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isLoggedIn: !!user,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
