-- BURN THE SQUARE Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID generation
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (extends Supabase auth.users)
CREATE TABLE IF NOT EXISTS public.users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT UNIQUE NOT NULL,
  name TEXT,
  role TEXT CHECK (role IN ('developer', 'artist', 'admin')) DEFAULT 'developer',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Projects table (for developers)
CREATE TABLE IF NOT EXISTS public.projects (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  api_key TEXT UNIQUE DEFAULT ('bts_' || replace(uuid_generate_v4()::text, '-', '')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tracks table (for artists)
CREATE TABLE IF NOT EXISTS public.tracks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  artist_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  duration_ms INTEGER,
  bpm FLOAT,
  key TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Stems table (audio layers)
CREATE TABLE IF NOT EXISTS public.stems (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  track_id UUID REFERENCES public.tracks(id) ON DELETE CASCADE,
  stem_type TEXT CHECK (stem_type IN ('drums', 'bass', 'melody', 'harmony', 'vocals', 'atmosphere', 'fx')) NOT NULL,
  file_url TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Game States table
CREATE TABLE IF NOT EXISTS public.game_states (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  name TEXT NOT NULL,
  description TEXT,
  intensity FLOAT DEFAULT 0.5 CHECK (intensity >= 0 AND intensity <= 1),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Adaptation Rules table
CREATE TABLE IF NOT EXISTS public.adaptation_rules (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  track_id UUID REFERENCES public.tracks(id) ON DELETE CASCADE,
  stem_id UUID REFERENCES public.stems(id) ON DELETE CASCADE,
  state_id UUID REFERENCES public.game_states(id) ON DELETE CASCADE,
  volume FLOAT DEFAULT 1.0 CHECK (volume >= 0 AND volume <= 1),
  crossfade_ms INTEGER DEFAULT 2000,
  filter_cutoff FLOAT,
  reverb_amount FLOAT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(project_id, stem_id, state_id)
);

-- Analytics Events table
CREATE TABLE IF NOT EXISTS public.events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  project_id UUID REFERENCES public.projects(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  state_from TEXT,
  state_to TEXT,
  timestamp TIMESTAMPTZ DEFAULT NOW(),
  metadata JSONB
);

-- Row Level Security Policies

-- Enable RLS
ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tracks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stems ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.game_states ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.adaptation_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.events ENABLE ROW LEVEL SECURITY;

-- Users policies
CREATE POLICY "Users can view their own profile"
  ON public.users FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Users can update their own profile"
  ON public.users FOR UPDATE
  USING (auth.uid() = id);

-- Projects policies
CREATE POLICY "Users can view their own projects"
  ON public.projects FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can create projects"
  ON public.projects FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own projects"
  ON public.projects FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own projects"
  ON public.projects FOR DELETE
  USING (auth.uid() = user_id);

-- Tracks policies
CREATE POLICY "Artists can view their own tracks"
  ON public.tracks FOR SELECT
  USING (auth.uid() = artist_id);

CREATE POLICY "Artists can create tracks"
  ON public.tracks FOR INSERT
  WITH CHECK (auth.uid() = artist_id);

CREATE POLICY "Artists can update their own tracks"
  ON public.tracks FOR UPDATE
  USING (auth.uid() = artist_id);

CREATE POLICY "Artists can delete their own tracks"
  ON public.tracks FOR DELETE
  USING (auth.uid() = artist_id);

-- Stems policies
CREATE POLICY "Users can view stems of their tracks"
  ON public.stems FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.tracks
    WHERE tracks.id = stems.track_id
    AND tracks.artist_id = auth.uid()
  ));

CREATE POLICY "Artists can create stems for their tracks"
  ON public.stems FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.tracks
    WHERE tracks.id = track_id
    AND tracks.artist_id = auth.uid()
  ));

-- Game States policies
CREATE POLICY "Users can view states of their projects"
  ON public.game_states FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.projects
    WHERE projects.id = game_states.project_id
    AND projects.user_id = auth.uid()
  ));

CREATE POLICY "Users can create states for their projects"
  ON public.game_states FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.projects
    WHERE projects.id = project_id
    AND projects.user_id = auth.uid()
  ));

CREATE POLICY "Users can update states of their projects"
  ON public.game_states FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM public.projects
    WHERE projects.id = game_states.project_id
    AND projects.user_id = auth.uid()
  ));

CREATE POLICY "Users can delete states of their projects"
  ON public.game_states FOR DELETE
  USING (EXISTS (
    SELECT 1 FROM public.projects
    WHERE projects.id = game_states.project_id
    AND projects.user_id = auth.uid()
  ));

-- Adaptation Rules policies
CREATE POLICY "Users can view rules of their projects"
  ON public.adaptation_rules FOR SELECT
  USING (EXISTS (
    SELECT 1 FROM public.projects
    WHERE projects.id = adaptation_rules.project_id
    AND projects.user_id = auth.uid()
  ));

CREATE POLICY "Users can create rules for their projects"
  ON public.adaptation_rules FOR INSERT
  WITH CHECK (EXISTS (
    SELECT 1 FROM public.projects
    WHERE projects.id = project_id
    AND projects.user_id = auth.uid()
  ));

CREATE POLICY "Users can update rules of their projects"
  ON public.adaptation_rules FOR UPDATE
  USING (EXISTS (
    SELECT 1 FROM public.projects
    WHERE projects.id = adaptation_rules.project_id
    AND projects.user_id = auth.uid()
  ));

-- Create a function to automatically create user profile on signup
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.users (id, email, name, role)
  VALUES (
    NEW.id,
    NEW.email,
    COALESCE(NEW.raw_user_meta_data->>'name', split_part(NEW.email, '@', 1)),
    COALESCE(NEW.raw_user_meta_data->>'role', 'developer')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger for new user signup
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON public.projects(user_id);
CREATE INDEX IF NOT EXISTS idx_tracks_artist_id ON public.tracks(artist_id);
CREATE INDEX IF NOT EXISTS idx_stems_track_id ON public.stems(track_id);
CREATE INDEX IF NOT EXISTS idx_game_states_project_id ON public.game_states(project_id);
CREATE INDEX IF NOT EXISTS idx_adaptation_rules_project_id ON public.adaptation_rules(project_id);
CREATE INDEX IF NOT EXISTS idx_adaptation_rules_state_id ON public.adaptation_rules(state_id);
CREATE INDEX IF NOT EXISTS idx_events_project_id ON public.events(project_id);
CREATE INDEX IF NOT EXISTS idx_events_timestamp ON public.events(timestamp);
