// lib/complaints.ts
import { supabase } from './auth';

export interface Complaint {
  id?: string;
  complaint_id?: string;
  user_id?: string;
  household_id: string;
  category: string;
  subject: string;
  description: string;
  status?: 'Pending' | 'In Progress' | 'Resolved';
  resolution_notes?: string;
  created_at?: string;
  updated_at?: string;
}

// Submit a new complaint
export async function submitComplaint(complaintData: {
  household_id: string;
  category: string;
  subject: string;
  description: string;
}) {
  try {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { data: null, error: 'User not authenticated' };
    }

    // Insert complaint
    const { data, error } = await supabase
      .from('complaints')
      .insert({
        user_id: user.id,
        household_id: complaintData.household_id,
        category: complaintData.category,
        subject: complaintData.subject,
        description: complaintData.description,
        status: 'Pending',
      })
      .select()
      .single();

    if (error) {
      console.error('Error submitting complaint:', error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error('Submit complaint error:', error);
    return { data: null, error: error.message || 'Failed to submit complaint' };
  }
}

// Get user's complaints
export async function getUserComplaints() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { data: null, error: 'User not authenticated' };
    }

    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching complaints:', error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error('Get complaints error:', error);
    return { data: null, error: error.message || 'Failed to fetch complaints' };
  }
}

// Get single complaint by ID
export async function getComplaintById(complaintId: string) {
  try {
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('complaint_id', complaintId)
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message || 'Failed to fetch complaint' };
  }
}

// Get all complaints (Admin only)
export async function getAllComplaints() {
  try {
    const { data, error } = await supabase
      .from('complaints')
      .select(`
        *,
        users!complaints_user_id_fkey (
          full_name,
          email,
          phone
        )
      `)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Error fetching all complaints:', error);
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    console.error('Get all complaints error:', error);
    return { data: null, error: error.message || 'Failed to fetch complaints' };
  }
}

// Update complaint status (Admin only)
export async function updateComplaintStatus(
  complaintId: string,
  status: 'Pending' | 'In Progress' | 'Resolved',
  resolutionNotes?: string
) {
  try {
    const updateData: any = { status };
    if (resolutionNotes) {
      updateData.resolution_notes = resolutionNotes;
    }

    const { data, error } = await supabase
      .from('complaints')
      .update(updateData)
      .eq('complaint_id', complaintId)
      .select()
      .single();

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message || 'Failed to update complaint' };
  }
}

// Delete complaint (Admin only)
export async function deleteComplaint(complaintId: string) {
  try {
    const { error } = await supabase
      .from('complaints')
      .delete()
      .eq('complaint_id', complaintId);

    if (error) {
      return { error: error.message };
    }

    return { error: null };
  } catch (error: any) {
    return { error: error.message || 'Failed to delete complaint' };
  }
}

// Get complaints by status
export async function getComplaintsByStatus(status: 'Pending' | 'In Progress' | 'Resolved') {
  try {
    const { data, error } = await supabase
      .from('complaints')
      .select('*')
      .eq('status', status)
      .order('created_at', { ascending: false });

    if (error) {
      return { data: null, error: error.message };
    }

    return { data, error: null };
  } catch (error: any) {
    return { data: null, error: error.message || 'Failed to fetch complaints' };
  }
}

// Get complaint statistics
export async function getComplaintStats() {
  try {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      return { data: null, error: 'User not authenticated' };
    }

    // Get counts for each status
    const { data: pending } = await supabase
      .from('complaints')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('status', 'Pending');

    const { data: inProgress } = await supabase
      .from('complaints')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('status', 'In Progress');

    const { data: resolved } = await supabase
      .from('complaints')
      .select('id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('status', 'Resolved');

    return {
      data: {
        pending: pending || 0,
        inProgress: inProgress || 0,
        resolved: resolved || 0,
      },
      error: null,
    };
  } catch (error: any) {
    return { data: null, error: error.message || 'Failed to fetch statistics' };
  }
}