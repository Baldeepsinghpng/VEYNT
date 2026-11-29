-- ==============================================================================
-- FORMAS.AI — Initial Database Migration
-- Version: 0001_initial_schema.sql
-- Description: Core tables (projects, milestones, tasks, concepts) with
--              composite ownership constraints and Row-Level Security (RLS).
-- ==============================================================================

-- ------------------------------------------------------------------------------
-- 1. Helper Function: Automatic updated_at Timestamp Refresh
-- ------------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- ------------------------------------------------------------------------------
-- 2. Projects Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.projects (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
  slug text NOT NULL,
  title text NOT NULL,
  subtitle text NOT NULL DEFAULT '',
  description text NOT NULL DEFAULT '',
  client jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'ideation'
    CHECK (status IN ('ideation', 'in_progress', 'review', 'completed', 'archived')),
  priority text NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  start_date date NOT NULL DEFAULT CURRENT_DATE,
  deadline_date date NOT NULL,
  tags text[] NOT NULL DEFAULT '{}'::text[],
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  -- Uniqueness per user
  CONSTRAINT projects_user_id_slug_key UNIQUE (user_id, slug),
  -- Composite key required for child composite foreign key references
  CONSTRAINT projects_id_user_id_key UNIQUE (id, user_id)
);

-- Indexes for common dashboard and workspace queries
CREATE INDEX IF NOT EXISTS idx_projects_user_id ON public.projects(user_id);
CREATE INDEX IF NOT EXISTS idx_projects_user_status ON public.projects(user_id, status);
CREATE INDEX IF NOT EXISTS idx_projects_user_updated ON public.projects(user_id, updated_at DESC);

-- Trigger for projects.updated_at
DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 3. Milestones Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.milestones (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
  title text NOT NULL,
  phase text NOT NULL
    CHECK (phase IN ('Research', 'Wireframing', 'Design System', 'Prototype', 'Handoff')),
  due_date date NOT NULL,
  is_completed boolean NOT NULL DEFAULT false,
  sort_order integer NOT NULL DEFAULT 0,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  -- Relational integrity: composite FK guarantees milestone shares owner with parent project
  CONSTRAINT milestones_project_user_fkey
    FOREIGN KEY (project_id, user_id)
    REFERENCES public.projects(id, user_id)
    ON DELETE CASCADE
);

-- Indexes for milestones
CREATE INDEX IF NOT EXISTS idx_milestones_project_id ON public.milestones(project_id);
CREATE INDEX IF NOT EXISTS idx_milestones_user_id ON public.milestones(user_id);

-- Trigger for milestones.updated_at
DROP TRIGGER IF EXISTS trg_milestones_updated_at ON public.milestones;
CREATE TRIGGER trg_milestones_updated_at
  BEFORE UPDATE ON public.milestones
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 4. Tasks Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
  title text NOT NULL,
  description text,
  status text NOT NULL DEFAULT 'todo'
    CHECK (status IN ('todo', 'in_progress', 'done')),
  priority text NOT NULL DEFAULT 'medium'
    CHECK (priority IN ('low', 'medium', 'high', 'urgent')),
  due_date date NOT NULL,
  assignee text,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  -- Relational integrity: composite FK guarantees task shares owner with parent project
  CONSTRAINT tasks_project_user_fkey
    FOREIGN KEY (project_id, user_id)
    REFERENCES public.projects(id, user_id)
    ON DELETE CASCADE
);

-- Indexes for tasks
CREATE INDEX IF NOT EXISTS idx_tasks_project_id ON public.tasks(project_id);
CREATE INDEX IF NOT EXISTS idx_tasks_user_id ON public.tasks(user_id);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON public.tasks(project_id, status);

-- Trigger for tasks.updated_at
DROP TRIGGER IF EXISTS trg_tasks_updated_at ON public.tasks;
CREATE TRIGGER trg_tasks_updated_at
  BEFORE UPDATE ON public.tasks
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 5. Concepts Table
-- ------------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.concepts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  project_id uuid NOT NULL,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE DEFAULT auth.uid(),
  title text NOT NULL,
  description text NOT NULL DEFAULT '',
  version text NOT NULL DEFAULT 'v1.0-draft',
  is_live_generation boolean NOT NULL DEFAULT false,
  generation_model text,
  tokens jsonb NOT NULL DEFAULT '{}'::jsonb,
  component_structure jsonb NOT NULL DEFAULT '[]'::jsonb,
  raw_concept jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),

  -- Relational integrity: composite FK guarantees concept shares owner with parent project
  CONSTRAINT concepts_project_user_fkey
    FOREIGN KEY (project_id, user_id)
    REFERENCES public.projects(id, user_id)
    ON DELETE CASCADE
);

-- Indexes for concepts
CREATE INDEX IF NOT EXISTS idx_concepts_project_id ON public.concepts(project_id);
CREATE INDEX IF NOT EXISTS idx_concepts_user_id ON public.concepts(user_id);

-- Trigger for concepts.updated_at
DROP TRIGGER IF EXISTS trg_concepts_updated_at ON public.concepts;
CREATE TRIGGER trg_concepts_updated_at
  BEFORE UPDATE ON public.concepts
  FOR EACH ROW
  EXECUTE FUNCTION public.handle_updated_at();

-- ------------------------------------------------------------------------------
-- 6. Row-Level Security (RLS) Enablement
-- ------------------------------------------------------------------------------
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.milestones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.concepts ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- 7. RLS Policies: Projects
-- ------------------------------------------------------------------------------
CREATE POLICY "projects_select_own"
  ON public.projects FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "projects_insert_own"
  ON public.projects FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "projects_update_own"
  ON public.projects FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "projects_delete_own"
  ON public.projects FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 8. RLS Policies: Milestones
-- ------------------------------------------------------------------------------
CREATE POLICY "milestones_select_own"
  ON public.milestones FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "milestones_insert_own"
  ON public.milestones FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "milestones_update_own"
  ON public.milestones FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "milestones_delete_own"
  ON public.milestones FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 9. RLS Policies: Tasks
-- ------------------------------------------------------------------------------
CREATE POLICY "tasks_select_own"
  ON public.tasks FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "tasks_insert_own"
  ON public.tasks FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "tasks_update_own"
  ON public.tasks FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "tasks_delete_own"
  ON public.tasks FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);

-- ------------------------------------------------------------------------------
-- 10. RLS Policies: Concepts
-- ------------------------------------------------------------------------------
CREATE POLICY "concepts_select_own"
  ON public.concepts FOR SELECT
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "concepts_insert_own"
  ON public.concepts FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "concepts_update_own"
  ON public.concepts FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "concepts_delete_own"
  ON public.concepts FOR DELETE
  TO authenticated
  USING (auth.uid() = user_id);
