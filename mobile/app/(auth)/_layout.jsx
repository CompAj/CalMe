import { View, Text } from 'react-native'
import React from 'react'
import { Stack } from 'expo-router';

export default function AuthLayout() {
    return <Stack>
        <Stack.Screen name="index" options={{ headerShown: true }} />
        <Stack.Screen name="signup" options={{ headerShown: true }} />
    </Stack>

}