import '../src/i18n/i18n'; // Initialize i18n
import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { setupDatabase } from '../src/services/database';

export default function RootLayout() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setupDatabase();
        setIsLoading(false);
    }, []);

    if (isLoading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                <ActivityIndicator size="large" color="#FF6B6B" />
            </View>
        );
    }

    return (
        <Stack>
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="symptoms" options={{ headerShown: false }} />
        </Stack>
    );
}
