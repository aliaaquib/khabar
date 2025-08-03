import { supabase } from '../src/lib/supabase';
import { Session } from '@supabase/supabase-js';

export class AuthService {
  static async getCurrentUser() {
    const { data: { user }, error } = await supabase.auth.getUser();
    if (error) throw error;
    return user;
  }

  static async getUserInterests(): Promise<string[]> {
    try {
      const user = await this.getCurrentUser();
      if (!user) return [];

      const { data, error } = await supabase
        .from('user_interests')
        .select('interest_id')
        .eq('user_id', user.id);

      if (error) throw error;
      
      return data.map(item => item.interest_id);
    } catch (error) {
      console.error('Error fetching user interests:', error);
      return [];
    }
  }

  static async saveUserInterests(interestIds: string[]): Promise<void> {
    try {
      const user = await this.getCurrentUser();
      if (!user) throw new Error('User not authenticated');

      // Delete existing interests
      const { error: deleteError } = await supabase
        .from('user_interests')
        .delete()
        .eq('user_id', user.id);

      if (deleteError) throw deleteError;

      // Insert new interests if any
      if (interestIds.length > 0) {
        const interestsToInsert = interestIds.map(interestId => ({
          user_id: user.id,
          interest_id: interestId
        }));

        const { error: insertError } = await supabase
          .from('user_interests')
          .insert(interestsToInsert);

        if (insertError) throw insertError;
      }
    } catch (error) {
      console.error('Error saving user interests:', error);
      throw error;
    }
  }

  // Add other authentication methods as needed
  static async signInWithEmail(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) throw error;
    return data;
  }

  static async signUp(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });
    if (error) throw error;
    return data;
  }

  static async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
  }

  static onAuthStateChange(callback: (session: Session | null) => void) {
    return supabase.auth.onAuthStateChange((event, session) => {
      callback(session);
    });
  }
}

export default AuthService;
