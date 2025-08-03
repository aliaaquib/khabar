import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { makeRedirectUri } from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';
import { Database } from '../types/supabase';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Get the redirect URL for the current platform
const getRedirectUrl = () => {
  if (process.env.NODE_ENV === 'development') {
    return makeRedirectUri({
      scheme: 'yourapp',
      path: 'auth/callback',
    });
  }
  return process.env.EXPO_PUBLIC_APP_URL || 'yourapp://';
};

// Auth methods
export const auth = {
  // Sign in with OTP (passwordless)
  signInWithOtp: async (email: string) => {
    const redirectUrl = getRedirectUrl();
    const { data, error } = await supabase.auth.signInWithOtp({
      email,
      options: {
        emailRedirectTo: redirectUrl,
        shouldCreateUser: true,
      },
    });
    
    if (error) {
      console.error('OTP sign in error:', error);
      throw error;
    }
    
    return data;
  },

  // Sign in with OAuth (Google)
  signInWithOAuth: async (options: { provider: 'google' | 'github', options?: any }) => {
    const redirectUrl = getRedirectUrl();
    
    // For web, we need to use the browser-based flow
    if (Platform.OS === 'web') {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: options.provider,
        options: {
          redirectTo: redirectUrl,
          ...options.options,
        },
      });

      if (error) throw error;
      return data;
    }
    
    // For mobile, use the auth session flow
    const { data, error } = await supabase.auth.signInWithOAuth({
      provider: options.provider,
      options: {
        redirectTo: redirectUrl,
        skipBrowserRedirect: true,
        ...options.options,
      },
    });

    if (error) throw error;
    
    // Open the auth URL in the browser
    if (data?.url) {
      const result = await WebBrowser.openAuthSessionAsync(
        data.url,
        redirectUrl
      );
      
      if (result.type === 'success') {
        const url = new URL(result.url);
        const params = new URLSearchParams(url.hash.substring(1));
        const accessToken = params.get('access_token');
        const refreshToken = params.get('refresh_token');
        
        if (accessToken && refreshToken) {
          await supabase.auth.setSession({
            access_token: accessToken,
            refresh_token: refreshToken,
          });
        }
      }
    }
    
    return data;
  },

  // Verify OTP
  verifyOtp: async (email: string, token: string) => {
    const { data, error } = await supabase.auth.verifyOtp({
      email,
      token,
      type: 'email',
    });
    
    if (error) {
      console.error('OTP verification error:', error);
      throw error;
    }
    
    return data;
  },

  // Reset password with OTP
  resetPassword: async (email: string) => {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'exp://your-redirect-url/reset-password',
    });
    
    if (error) {
      console.error('Password reset error:', error);
      throw error;
    }
    
    return data;
  },

  // Update password
  updatePassword: async (newPassword: string) => {
    const { data, error } = await supabase.auth.updateUser({
      password: newPassword,
    });
    
    if (error) {
      console.error('Update password error:', error);
      throw error;
    }
    
    return data;
  },

  // Sign out
  signOut: async () => {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  },

  // Get current user
  getUser: async () => {
    const { data: { user } } = await supabase.auth.getUser();
    return user;
  },

  // Get session
  getSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  // Listen for auth state changes
  onAuthStateChange: (callback: (event: string, session: any) => void) => {
    return supabase.auth.onAuthStateChange(callback);
  },
};

// Database methods
export const db = {
  // Example: Get user profile
  getProfile: async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error) throw error;
    return data;
  },

  // Example: Update user profile
  updateProfile: async (userId: string, updates: any) => {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },
};
