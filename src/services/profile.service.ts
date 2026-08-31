import { supabase, isSupabaseConfigured } from './supabase';
import { demoUser } from '../lib/mockData';

export const profileService = {
  getMyProfile: async (userId?: string) => {
    if (!isSupabaseConfigured) return demoUser;
    const { data, error } = await supabase.from('profiles').select('*').eq('user_id', userId).single();
    if (error) throw error;
    return data;
  }
};
