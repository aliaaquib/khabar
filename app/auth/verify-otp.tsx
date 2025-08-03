import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { OtpInput } from '@/components/OtpInput';
import { auth } from '../../src/lib/supabase';

export default function VerifyOtpScreen() {
  const [otp, setOtp] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const { email, type = 'signup' } = useLocalSearchParams<{ email?: string; type?: string }>();

  const handleVerifyOtp = async (code: string) => {
    try {
      setIsLoading(true);
      setError('');

      if (typeof email !== 'string') {
        throw new Error('Email is required');
      }

      await auth.verifyOtp(email, code);
      
      // Redirect based on the verification type
      if (type === 'recovery') {
        router.push('/auth/update-password');
      } else {
        // Navigate to home or profile setup
        router.replace('/(tabs)');
      }
    } catch (error: any) {
      console.error('OTP verification error:', error);
      setError(error.message || 'Invalid or expired code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendCode = async () => {
    try {
      if (typeof email !== 'string') {
        throw new Error('Email is required');
      }
      
      setIsLoading(true);
      setError('');
      
      if (type === 'recovery') {
        await auth.resetPassword(email as string);
      } else {
        await auth.signInWithOtp(email as string);
      }
      
      Alert.alert('Success', 'A new verification code has been sent to your email.');
    } catch (error: any) {
      console.error('Resend error:', error);
      setError(error.message || 'Failed to resend code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Verify Your Email</Text>
        <Text style={styles.subtitle}>
          We've sent a 6-digit verification code to {email}
        </Text>
        
        <OtpInput
          length={6}
          onComplete={handleVerifyOtp}
          error={error}
          autoFocus
        />
        
        <View style={styles.footer}>
          <Text style={styles.footerText}>Didn't receive a code? </Text>
          <TouchableOpacity 
            onPress={handleResendCode}
            disabled={isLoading}
          >
            <Text style={styles.resendLink}>
              {isLoading ? 'Sending...' : 'Resend Code'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 32,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    color: '#6b7280',
    fontSize: 14,
  },
  resendLink: {
    color: '#FF3B30',
    fontWeight: '600',
    fontSize: 14,
  },
});
