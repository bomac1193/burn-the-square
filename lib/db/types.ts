export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          email: string
          name: string | null
          role: 'developer' | 'artist' | 'admin'
          created_at: string
        }
        Insert: {
          id?: string
          email: string
          name?: string | null
          role: 'developer' | 'artist' | 'admin'
          created_at?: string
        }
        Update: {
          id?: string
          email?: string
          name?: string | null
          role?: 'developer' | 'artist' | 'admin'
          created_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          user_id: string
          name: string
          api_key: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          name: string
          api_key?: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          name?: string
          api_key?: string
          created_at?: string
        }
      }
      tracks: {
        Row: {
          id: string
          artist_id: string
          title: string
          duration_ms: number | null
          bpm: number | null
          created_at: string
        }
        Insert: {
          id?: string
          artist_id: string
          title: string
          duration_ms?: number | null
          bpm?: number | null
          created_at?: string
        }
        Update: {
          id?: string
          artist_id?: string
          title?: string
          duration_ms?: number | null
          bpm?: number | null
          created_at?: string
        }
      }
      stems: {
        Row: {
          id: string
          track_id: string
          stem_type: 'drums' | 'bass' | 'melody' | 'harmony' | 'vocals' | 'atmosphere' | 'fx'
          file_url: string
          created_at: string
        }
        Insert: {
          id?: string
          track_id: string
          stem_type: 'drums' | 'bass' | 'melody' | 'harmony' | 'vocals' | 'atmosphere' | 'fx'
          file_url: string
          created_at?: string
        }
        Update: {
          id?: string
          track_id?: string
          stem_type?: 'drums' | 'bass' | 'melody' | 'harmony' | 'vocals' | 'atmosphere' | 'fx'
          file_url?: string
          created_at?: string
        }
      }
      game_states: {
        Row: {
          id: string
          project_id: string
          name: string
          description: string | null
          intensity: number
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          name: string
          description?: string | null
          intensity?: number
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          name?: string
          description?: string | null
          intensity?: number
          created_at?: string
        }
      }
      adaptation_rules: {
        Row: {
          id: string
          project_id: string
          track_id: string
          stem_id: string
          state_id: string
          volume: number
          crossfade_ms: number
          created_at: string
        }
        Insert: {
          id?: string
          project_id: string
          track_id: string
          stem_id: string
          state_id: string
          volume?: number
          crossfade_ms?: number
          created_at?: string
        }
        Update: {
          id?: string
          project_id?: string
          track_id?: string
          stem_id?: string
          state_id?: string
          volume?: number
          crossfade_ms?: number
          created_at?: string
        }
      }
    }
  }
}

// Convenience types
export type User = Database['public']['Tables']['users']['Row']
export type Project = Database['public']['Tables']['projects']['Row']
export type Track = Database['public']['Tables']['tracks']['Row']
export type Stem = Database['public']['Tables']['stems']['Row']
export type GameState = Database['public']['Tables']['game_states']['Row']
export type AdaptationRule = Database['public']['Tables']['adaptation_rules']['Row']

// Extended types with relations
export interface ProjectWithRelations extends Project {
  game_states?: GameState[]
  adaptation_rules?: AdaptationRuleWithRelations[]
}

export interface TrackWithStems extends Track {
  stems?: Stem[]
}

export interface AdaptationRuleWithRelations extends AdaptationRule {
  stems?: Stem
  game_states?: GameState
  tracks?: Track
}
