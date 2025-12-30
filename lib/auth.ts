// lib/auth.ts
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Sign up new user (always as 'User' role)
export async function signUp(data: {
  email: string;
  password: string;
  fullName: string;
  phone: string;
  role?: string;
}) {
  try {
    // 1. Create Supabase Auth user
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          full_name: data.fullName,
          phone: data.phone,
        },
      },
    });

    if (authError) {
      if (authError.message.includes('already registered')) {
        return { data: null, error: 'This email is already registered' };
      }
      return { data: null, error: authError.message };
    }

    // 2. Create user record in users table
    if (authData.user) {
      const { error: dbError } = await supabase.from('users').insert({
        id: authData.user.id,
        email: data.email,
        full_name: data.fullName,
        phone: data.phone,
        role: 'User', // Always User for signups
      });

      if (dbError) {
        console.error('Database insert error:', dbError);
        return { data: null, error: 'Failed to create user profile' };
      }
    }

    return { data: authData, error: null };
  } catch (error: any) {
    console.error('Signup error:', error);
    return { data: null, error: error.message || 'An unexpected error occurred' };
  }
}

// Sign in user - checks against users table
export async function signIn(email: string, password: string) {
  try {
    // 1. Authenticate with Supabase Auth
    const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (authError) {
      console.error('Auth error:', authError);
      return { data: null, error: 'Invalid email or password' };
    }

    if (!authData.user) {
      return { data: null, error: 'Authentication failed' };
    }

    // 2. Try to fetch user details - use a simple query without RLS complexity
    // First try with current client
    let userData = null;
    let userError = null;
    
    try {
      const result = await supabase
        .from('users')
        .select('id, email, full_name, phone, role, created_at, updated_at')
        .eq('id', authData.user.id)
        .single();
      
      userData = result.data;
      userError = result.error;
    } catch (err) {
      console.error('Error fetching user:', err);
      userError = err;
    }

    console.log('User data:', userData);
    console.log('User error:', userError);

    // If there's an error fetching user data (but not "not found")
    if (userError && userError.code !== 'PGRST116') {
      console.error('User data fetch error:', userError);
      await supabase.auth.signOut();
      return { data: null, error: 'Failed to fetch user profile. Please try again.' };
    }

    // If user doesn't exist in users table, create profile as regular User
    // Admin accounts must be created manually in database
    if (!userData) {
      console.log('No user profile found, creating User profile...');
      
      const { data: insertData, error: insertError } = await supabase.from('users').insert({
        id: authData.user.id,
        email: authData.user.email || email,
        full_name: authData.user.user_metadata?.full_name || '',
        phone: authData.user.user_metadata?.phone || '',
        role: 'User', // Always create as User - admins must be manually created
      }).select().single();

      console.log('Insert result:', insertData);
      console.log('Insert error:', insertError);

      if (insertError) {
        console.error('Failed to create profile:', insertError);
        await supabase.auth.signOut();
        return { data: null, error: 'Failed to create user profile. Please try again.' };
      }

      // Update user metadata with role
      await supabase.auth.updateUser({
        data: { role: 'User' }
      });

      // Return with newly created User profile
      return {
        data: {
          user: authData.user,
          session: authData.session,
          profile: insertData
        },
        error: null
      };
    }

    // 3. Update user metadata with role for middleware access
    if (userData.role) {
      await supabase.auth.updateUser({
        data: { role: userData.role }
      });
    }

    // 4. Return combined data with profile from users table
    return { 
      data: {
        user: authData.user,
        session: authData.session,
        profile: userData
      }, 
      error: null 
    };
  } catch (error: any) {
    console.error('Sign in error:', error);
    return { data: null, error: error.message || 'An unexpected error occurred' };
  }
}

// Sign out user
export async function signOut() {
  try {
    const { error } = await supabase.auth.signOut();
    if (error) {
      return { error: error.message };
    }
    return { error: null };
  } catch (error: any) {
    console.error('Sign out error:', error);
    return { error: error.message || 'An unexpected error occurred' };
  }
}

// Get current user with role information from users table
export async function getCurrentUser() {
  try {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return null;

    // Get user details from users table
    const { data: userData, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', user.id)
      .single();

    if (error) {
      console.error('Error fetching user data:', error);
      return null;
    }

    return userData;
  } catch (error) {
    console.error('Get current user error:', error);
    return null;
  }
}

// Check if user is admin (from users table)
export async function isAdmin() {
  const user = await getCurrentUser();
  return user?.role === 'Admin';
}

// Get session
export async function getSession() {
  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return session;
  } catch (error) {
    console.error('Get session error:', error);
    return null;
  }
}

// Listen to auth state changes
export function onAuthStateChange(callback: (event: string, session: any) => void) {
  return supabase.auth.onAuthStateChange(callback);
}

// Update user profile in users table
export async function updateUserProfile(data: {
  fullName?: string;
  phone?: string;
}) {
  try {
    const user = await getCurrentUser();
    if (!user) {
      return { error: 'No user found' };
    }

    const updateData: any = {};
    if (data.fullName) updateData.full_name = data.fullName;
    if (data.phone) updateData.phone = data.phone;
    updateData.updated_at = new Date().toISOString();

    const { error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', user.id);

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (error: any) {
    console.error('Update profile error:', error);
    return { error: error.message || 'An unexpected error occurred' };
  }
}

// Check if user exists in users table
export async function checkUserExists(email: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('email, role, full_name, phone')
      .eq('email', email)
      .single();

    if (error || !data) {
      return { exists: false, data: null };
    }

    return { exists: true, data };
  } catch (error) {
    return { exists: false, data: null };
  }
}

// Get user by ID from users table
export async function getUserById(userId: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error || !data) {
      return null;
    }

    return data;
  } catch (error) {
    console.error('Get user by ID error:', error);
    return null;
  }
}

// Get all users (Admin only)
export async function getAllUsers() {
  try {
    // Get current user directly to avoid recursion
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { data: null, error: 'Not authenticated' };
    }

    // Check user role from the users table
    const { data: currentUserData } = await supabase
      .from('users')
      .select('role')
      .eq('id', user.id)
      .single();

    if (currentUserData?.role !== 'Admin') {
      return { data: null, error: 'Unauthorized. Admin access required.' };
    }

    // Fetch all users
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error('Get all users error:', error);
    return { data: null, error: error.message || 'An unexpected error occurred' };
  }
}