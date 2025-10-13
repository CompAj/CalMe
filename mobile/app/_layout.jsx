import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../global.css';
import SafeScreen from '../components/SafeScreen'
import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'react-native';
import { useRouter, useSegments } from 'expo-router';
import { useAuthStore } from '../store/authStore';


export default function RootLayout() {
  const { user, checkAuth, token, checkAPI } = useAuthStore();
  const router = useRouter();
  const segments = useSegments();
  useEffect(() => {
    checkAuth();
  }, [])


  // Handling Navigation
  useEffect(() => {
    const inAuthScreen = segments[0] === "(auth)";
    const isSignedIn = user && token;
    const navigate = async () => {
      if (!inAuthScreen && !isSignedIn) router.replace("/(auth)");
      else if (inAuthScreen && isSignedIn) {
        await checkAPI();
        router.replace("/(tabs)");
      }
    }

    navigate();
  }, [user, token, segments])

  return (
    <SafeAreaProvider>
      <SafeScreen>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name='(tabs)' />
          <Stack.Screen name='(auth)' />
        </Stack>
      </SafeScreen>
    </SafeAreaProvider>
  )
}
