import { Text } from '@react-navigation/elements';
import { Tabs } from 'expo-router';
import React from 'react';
import { TouchableOpacity, Animated, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// 커스텀 애니메이션 탭 버튼 컴포넌트
const AnimatedTabButton = ({ onPress, onLongPress, children, style, insets }: any) => {
  const scaleValue = React.useRef(new Animated.Value(1)).current;
  const opacityValue = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.parallel([
      Animated.spring(scaleValue, {
        toValue: 0.95,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
      Animated.timing(opacityValue, {
        toValue: 0.7,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const handlePressOut = () => {
    Animated.parallel([
      Animated.spring(scaleValue, {
        toValue: 1,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
      Animated.timing(opacityValue, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress || undefined}
      onLongPress={onLongPress || undefined}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      activeOpacity={1}
      style={[
        style,
        {
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          paddingBottom: insets.bottom > 0 ? 8 : 4,
        }
      ]}
    >
      <Animated.View
        style={{
          transform: [{ scale: scaleValue }],
          opacity: opacityValue,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </Animated.View>
    </TouchableOpacity>
  );
};

// 커스텀 탭 아이콘 컴포넌트
const AnimatedTabIcon = ({ focused, color, icon, label }: any) => {
  const scaleValue = React.useRef(new Animated.Value(focused ? 1.1 : 1)).current;
  const translateYValue = React.useRef(new Animated.Value(focused ? -2 : 0)).current;

  React.useEffect(() => {
    Animated.parallel([
      Animated.spring(scaleValue, {
        toValue: focused ? 1.1 : 1,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
      Animated.spring(translateYValue, {
        toValue: focused ? -2 : 0,
        useNativeDriver: true,
        tension: 300,
        friction: 10,
      }),
    ]).start();
  }, [focused]);

  return (
    <Animated.View
      style={{
        transform: [
          { scale: scaleValue },
          { translateY: translateYValue }
        ],
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <View style={{
        width: focused ? 32 : 28,
        height: focused ? 32 : 28,
        borderRadius: focused ? 16 : 14,
        backgroundColor: focused ? 'rgba(0, 122, 255, 0.15)' : 'transparent',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 2,
      }}>
        <Text style={{ 
          color, 
          fontSize: focused ? 18 : 16, 
          fontWeight: focused ? 'bold' : 'normal',
        }}>
          {icon}
        </Text>
      </View>
    </Animated.View>
  );
};

export default function MainUserLayout() {
    const insets = useSafeAreaInsets();
    
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    paddingBottom: insets.bottom, // 하단 Safe Area 고려
                    paddingTop: 8, // 상단 패딩 추가
                    height: 68 + insets.bottom, // 탭 바 높이 조정
                    backgroundColor: '#FFFFFF',
                    borderTopWidth: 1,
                    borderTopColor: '#E0E0E0',
                    overflow: 'hidden', // 효과가 탭바 영역을 벗어나지 않도록
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    right: 0,
                    elevation: 8,
                    shadowColor: '#000',
                    shadowOffset: { width: 0, height: -2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                },
                tabBarItemStyle: {
                    paddingVertical: 4, // 버튼 내부 패딩
                    marginBottom: insets.bottom > 0 ? 4 : 0, // Safe Area가 있을 때만 마진 추가
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    marginTop: 2,
                },
                tabBarActiveTintColor: '#007AFF',
                tabBarInactiveTintColor: '#8E8E93',
                tabBarHideOnKeyboard: true, // 키보드가 올라올 때 탭바 숨기기
                // 화면 배경색 설정
                sceneStyle: {
                    backgroundColor: '#FAFAFA',
                },
                // 애니메이션 없애기 (부드러운 전환을 위해)
                animation: 'none',
            }}>
            <Tabs.Screen
                name="index"
                options={{
                    tabBarIcon: ({ focused, color }) => {
                        return (
                            <Text style={{ 
                                color, 
                                fontSize: 16, 
                                fontWeight: focused ? 'bold' : 'normal' 
                            }}>
                                H
                            </Text>
                        );
                    },
                    title: 'Home',
                    tabBarButton: (props) => {
                        // 타입 안전성을 위해 필요한 props만 추출
                        const { onPress, onLongPress, children, style } = props;
                        return (
                            <TouchableOpacity
                                onPress={onPress || undefined}
                                onLongPress={onLongPress || undefined}
                                style={[
                                    style,
                                    {
                                        flex: 1,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        paddingBottom: insets.bottom > 0 ? 8 : 4,
                                        overflow: 'hidden', // 터치 효과 제한
                                    }
                                ]}
                                activeOpacity={0.7} // 터치 투명도 조절
                            >
                                {children}
                            </TouchableOpacity>
                        );
                    },
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    tabBarIcon: ({ focused, color }) => {
                        return (
                            <Text style={{ 
                                color, 
                                fontSize: 16, 
                                fontWeight: focused ? 'bold' : 'normal' 
                            }}>
                                P
                            </Text>
                        );
                    },
                    title: 'Profile',
                    tabBarButton: (props) => {
                        // 타입 안전성을 위해 필요한 props만 추출
                        const { onPress, onLongPress, children, style } = props;
                        return (
                            <TouchableOpacity
                                onPress={onPress || undefined}
                                onLongPress={onLongPress || undefined}
                                style={[
                                    style,
                                    {
                                        flex: 1,
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        paddingBottom: insets.bottom > 0 ? 8 : 4,
                                        overflow: 'hidden', // 터치 효과 제한
                                    }
                                ]}
                                activeOpacity={0.7} // 터치 투명도 조절
                            >
                                {children}
                            </TouchableOpacity>
                        );
                    },
                }}
            />
        </Tabs>
    );
}
