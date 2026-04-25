/**
 * resumeService.js
 * ─────────────────────────────────────────────────────────────────────────────
 * All Supabase database operations for resumes.
 *
 * Security model:
 *  - RLS (Row Level Security) is enabled on the resumes table
 *  - Every query is automatically scoped to the authenticated user
 *  - Users CANNOT read, update, or delete other users' resumes
 *  - The anon key + RLS = safe for browser use
 *
 * Table: resumes
 *  id          uuid (PK)
 *  user_id     uuid (FK → auth.users)
 *  title       text
 *  template    text
 *  color_theme text
 *  content     jsonb  ← full resume JSON
 *  created_at  timestamptz
 *  updated_at  timestamptz (auto-updated by trigger)
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { supabase } from '../lib/supabaseClient';

/**
 * Save (create or update) a resume.
 * @param {string}  userId     - Authenticated user's UUID
 * @param {object}  resumeData - Full resume JSON object
 * @param {string}  template   - Template ID (e.g. 'classic')
 * @param {string}  colorTheme - Color theme ID (e.g. 'blue')
 * @param {string|null} resumeId - Existing resume UUID to update, or null to create
 * @returns {string} The resume UUID
 */
export async function saveResume(userId, resumeData, template, colorTheme, resumeId = null) {
  const payload = {
    user_id:     userId,
    title:       resumeData.personalInfo?.fullName?.trim() || 'Untitled Resume',
    template:    template || 'classic',
    color_theme: colorTheme || 'blue',
    content:     resumeData,
  };

  if (resumeId) {
    // UPDATE existing resume
    const { data, error } = await supabase
      .from('resumes')
      .update(payload)
      .eq('id', resumeId)
      .eq('user_id', userId)   // Extra safety: ensure user owns this resume
      .select('id')
      .single();

    if (error) throw new Error(`Failed to update resume: ${error.message}`);
    return data.id;
  }

  // INSERT new resume
  const { data, error } = await supabase
    .from('resumes')
    .insert(payload)
    .select('id')
    .single();

  if (error) throw new Error(`Failed to create resume: ${error.message}`);
  return data.id;
}

/**
 * Fetch all resumes for the authenticated user.
 * @param {string} userId - Authenticated user's UUID
 * @returns {Array} Array of resume objects, newest first
 */
export async function getUserResumes(userId) {
  const { data, error } = await supabase
    .from('resumes')
    .select('id, title, template, color_theme, created_at, updated_at')
    .eq('user_id', userId)
    .order('updated_at', { ascending: false });

  if (error) throw new Error(`Failed to fetch resumes: ${error.message}`);
  return data ?? [];
}

/**
 * Fetch a single resume with full content.
 * @param {string} resumeId - Resume UUID
 * @param {string} userId   - Authenticated user's UUID (ownership check)
 * @returns {object} Full resume object
 */
export async function getResume(resumeId, userId) {
  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('id', resumeId)
    .eq('user_id', userId)
    .single();

  if (error) throw new Error(`Failed to fetch resume: ${error.message}`);
  return data;
}

/**
 * Delete a resume.
 * @param {string} resumeId - Resume UUID
 * @param {string} userId   - Authenticated user's UUID (ownership check)
 */
export async function deleteResume(resumeId, userId) {
  const { error } = await supabase
    .from('resumes')
    .delete()
    .eq('id', resumeId)
    .eq('user_id', userId);  // Extra safety: ensure user owns this resume

  if (error) throw new Error(`Failed to delete resume: ${error.message}`);
}
