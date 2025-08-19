import { Text } from '@react-navigation/elements';
import { Tabs } from 'expo-router';
import React from 'react';

export default function MainUserLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarStyle: {
                    display: 'none', // 탭 바 완전히 숨기기
                },
            }}>
            <Tabs.Screen
                name="index"
                
                options={{
                    tabBarIcon: () => {
                        return <Text>H</Text>;
                    },
                    title: 'Home',
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    tabBarIcon: () => {
                        return <Text>P</Text>;
                    },
                    title: 'Profile',
                }}
            />
        </Tabs>
    );
}
