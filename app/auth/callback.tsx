import { useEffect } from 'react';
import { View, ActivityIndicator, Text } from 'react-native';
import { useRouter } from 'expo-router';
import { supabase } from '../../src/lib/supabase';

export default function AuthCallback() {
  const router = useRouter();

  useEffect(() => {
    const handleDeepLink = async () => {
      // This will be called when the app is opened from a deep link
      const { data: { session }, error } = await supabase.auth.getSession();
      
      if (error) {
        console.error('Error getting session:', error);
        router.replace('/(auth)/sign-in');
        return;
      }

      if (session) {
        // Successfully authenticated, navigate to home
        router.replace('/(tabs)');
      } else {
        // No session found, redirect to sign in
        router.replace('/(auth)/sign-in');
      }
    };

    handleDeepLink();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" />
      <Text style={{ marginTop: 10 }}>Signing you in...</Text>
    </View>
  );
}
