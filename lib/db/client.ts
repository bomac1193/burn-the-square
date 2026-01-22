import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Client for browser-side operations (untyped for flexibility)
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Helper to get current user
export async function getCurrentUser() {
  const { data: { user }, error } = await supabase.auth.getUser()
  if (error) throw error
  return user
}

// Helper to get user profile
export async function getUserProfile(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single()

  if (error) throw error
  return data
}

// Auth helpers
export async function signUp(email: string, password: string, name: string, role: 'developer' | 'artist') {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        name,
        role,
      },
    },
  })

  if (error) throw error
  return data
}

export async function signIn(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (error) throw error
  return data
}

export async function signOut() {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

// Project helpers
export async function getProjects(userId: string) {
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function getProject(projectId: string) {
  const { data, error } = await supabase
    .from('projects')
    .select(`
      *,
      game_states (*),
      adaptation_rules (
        *,
        stems (*),
        tracks (*)
      )
    `)
    .eq('id', projectId)
    .single()

  if (error) throw error
  return data
}

export async function createProject(userId: string, name: string) {
  const { data, error } = await supabase
    .from('projects')
    .insert({
      user_id: userId,
      name,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteProject(projectId: string) {
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', projectId)

  if (error) throw error
}

// Game State helpers
export async function getGameStates(projectId: string) {
  const { data, error } = await supabase
    .from('game_states')
    .select('*')
    .eq('project_id', projectId)
    .order('created_at', { ascending: true })

  if (error) throw error
  return data
}

export async function createGameState(projectId: string, name: string, intensity: number = 0.5) {
  const { data, error } = await supabase
    .from('game_states')
    .insert({
      project_id: projectId,
      name,
      intensity,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateGameState(stateId: string, updates: { name?: string; intensity?: number }) {
  const { data, error } = await supabase
    .from('game_states')
    .update(updates)
    .eq('id', stateId)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function deleteGameState(stateId: string) {
  const { error } = await supabase
    .from('game_states')
    .delete()
    .eq('id', stateId)

  if (error) throw error
}

// Track helpers
export async function getTracks(artistId: string) {
  const { data, error } = await supabase
    .from('tracks')
    .select(`
      *,
      stems (*)
    `)
    .eq('artist_id', artistId)
    .order('created_at', { ascending: false })

  if (error) throw error
  return data
}

export async function createTrack(artistId: string, title: string, bpm?: number) {
  const { data, error } = await supabase
    .from('tracks')
    .insert({
      artist_id: artistId,
      title,
      bpm,
    })
    .select()
    .single()

  if (error) throw error
  return data
}

// Adaptation Rule helpers
export async function getAdaptationRules(projectId: string) {
  const { data, error } = await supabase
    .from('adaptation_rules')
    .select(`
      *,
      stems (*),
      game_states (*),
      tracks (*)
    `)
    .eq('project_id', projectId)

  if (error) throw error
  return data
}

export async function createAdaptationRule(rule: {
  project_id: string
  track_id: string
  stem_id: string
  state_id: string
  volume?: number
  crossfade_ms?: number
}) {
  const { data, error } = await supabase
    .from('adaptation_rules')
    .insert(rule)
    .select()
    .single()

  if (error) throw error
  return data
}

export async function updateAdaptationRule(ruleId: string, updates: { volume?: number; crossfade_ms?: number }) {
  const { data, error } = await supabase
    .from('adaptation_rules')
    .update(updates)
    .eq('id', ruleId)
    .select()
    .single()

  if (error) throw error
  return data
}
