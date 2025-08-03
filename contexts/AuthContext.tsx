import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { auth, db } from '../src/lib/supabase';
import { Database } from '../src/types/supabase';

type Profile = Database['public']['Tables']['profiles']['Row'];

type AuthContextType = {
  user: User | null;
  profile: Profile | null;
  session: Session | null;
  isLoading: boolean;
  error: string | null;
  signInWithOtp: (email: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  verifyOtp: (email: string, token: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updatePassword: (newPassword: string) => Promise<void>;
  signOut: () => Promise<void>;
  updateProfile: (updates: Partial<Profile>) => Promise<void>;
  clearError: () => void;
};



const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load user and session on mount
  useEffect(() => {
    // Get initial session
    auth.getSession().then((session: Session | null) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        loadProfile(session.user.id);
      } else {
        setIsLoading(false);
      }
    }).catch((error: Error) => {
      console.error('Error getting session:', error);
      setIsLoading(false);
    });

    // Listen for auth state changes
    const { data: { subscription } } = auth.onAuthStateChange(
      async (event: string, session: Session | null) => {
        setSession(session);
        setUser(session?.user ?? null);
        
        if (event === 'SIGNED_IN' && session?.user) {
          await loadProfile(session.user.id);
        } else if (event === 'SIGNED_OUT') {
          setProfile(null);
        }
        
        if (isLoading) {
          setIsLoading(false);
        }
      }
    );

    return () => {
      subscription.unsubscribe();
    };
  }, [isLoading]);

  // Load user profile
  const loadProfile = async (userId: string) => {
    try {
      setIsLoading(true);
      const profileData = await db.getProfile(userId);
      setProfile(profileData);
    } catch (error) {
      console.error('Error loading profile:', error);
      setError('Failed to load user profile');
    } finally {
      setIsLoading(false);
    }
  };

  // Sign in with OTP
  const signInWithOtp = async (email: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await auth.signInWithOtp(email);
    } catch (error: any) {
      console.error('OTP sign in error:', error);
      const errorMessage = error.message || 'Failed to send OTP. Please try again.';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Sign in with Google
  const signInWithGoogle = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      await auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${process.env.EXPO_PUBLIC_APP_URL || 'exp://your-redirect-url'}`,
          queryParams: {
            access_type: 'offline',
            prompt: 'consent',
          },
        },
      });
      
    } catch (error: any) {
      console.error('Google sign in error:', error);
      const errorMessage = error.message || 'Failed to sign in with Google. Please try again.';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Verify OTP
  const verifyOtp = async (email: string, token: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await auth.verifyOtp(email, token);
    } catch (error: any) {
      console.error('OTP verification error:', error);
      const errorMessage = error.message || 'Invalid or expired OTP. Please try again.';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Reset password
  const resetPassword = async (email: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await auth.resetPassword(email);
    } catch (error: any) {
      console.error('Password reset error:', error);
      const errorMessage = error.message || 'Failed to send password reset email. Please try again.';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Update password
  const updatePassword = async (newPassword: string) => {
    try {
      setIsLoading(true);
      setError(null);
      await auth.updatePassword(newPassword);
    } catch (error: any) {
      console.error('Update password error:', error);
      const errorMessage = error.message || 'Failed to update password. Please try again.';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Sign up with email (triggers OTP)
  const signUp = async (email: string) => {
    try {
      setIsLoading(true);
      setError(null);
      
      // Basic validation
      if (!email || !email.includes('@')) {
        throw new Error('Please enter a valid email address');
      }
      
      await auth.signInWithOtp(email);
      
    } catch (error: any) {
      console.error('Sign up error:', error);
      let errorMessage = error.message || 'Failed to sign up. Please try again.';
      
      if (error.message?.includes('already registered')) {
        errorMessage = 'This email is already registered. Please sign in instead.';
      }
      
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Sign out
  const signOut = async () => {
    try {
      setIsLoading(true);
      await auth.signOut();
      setUser(null);
      setProfile(null);
      setSession(null);
    } catch (error: any) {
      console.error('Sign out error:', error);
      setError(error.message || 'Failed to sign out. Please try again.');
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Update user profile
  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) throw new Error('Not authenticated');
    
    try {
      setIsLoading(true);
      setError(null);
      const updatedProfile = await db.updateProfile(user.id, updates);
      setProfile((prev: Profile | null) => (prev ? { ...prev, ...updatedProfile } : updatedProfile));
      return updatedProfile;
    } catch (error: any) {
      console.error('Update profile error:', error);
      const errorMessage = error.message || 'Failed to update profile. Please try again.';
      setError(errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  // Clear error message
  const clearError = () => setError(null);

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        session,
        isLoading,
        error,
        signInWithOtp,
        signInWithGoogle,
        verifyOtp,
        resetPassword,
        updatePassword,
        signOut,
        updateProfile,
        clearError,
      }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}