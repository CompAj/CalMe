import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
export default function TabLayout() {
    const insets = useSafeAreaInsets();

    return (
        <Tabs

            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: "#E53E3E",
                tabBarInactiveTintColor: "#A0AEC0",
                headerTitleStyle: {
                    color: "#E53E3E",
                    fontWeight: 600
                },
                headerShadowVisible: false,
                tabBarStyle: {
                    paddingTop: 5,
                    paddingBottom: insets.bottom,
                    borderTopWidth: 1,
                    borderTopColor: "#E2E8F0",
                    backgroundColor: "#F3F4F6",
                    height: 60 + insets.bottom,
                }

            }}

        >
            <Tabs.Screen name='index' options={{
                title: "Home",
                tabBarIcon: ({ color, size }) => <Ionicons name='home-outline' size={size} color={color} />

            }} />
            <Tabs.Screen name='create' options={{
                title: "Create",
                tabBarIcon: ({ color, size }) => <Ionicons name='add-circle-outline' size={size} color={color} />

            }} />
            <Tabs.Screen name='profile' options={{
                title: "Profile",
                tabBarIcon: ({ color, size }) => <Ionicons name='person-outline' size={size} color={color} />
            }} />

            <Tabs.Screen name='itemSelect' options={{
                href: null,
            }} />
        </Tabs>
    )
}

