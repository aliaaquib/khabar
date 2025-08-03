import { Stack } from 'expo-router';

export default function AuthLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="sign-in" />
      <Stack.Screen name="sign-up" />
      <Stack.Screen name="forgot-password" />
      <Stack.Screen 
        name="callback" 
        options={{
          // Disable gestures to prevent going back to the auth flow
          gestureEnabled: false,
        }}
      />
    </Stack>
  );
}
