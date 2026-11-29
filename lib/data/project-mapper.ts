/**
 * FORMAS.AI — Domain Mappers & Type Harmonization Adapter
 *
 * Provides bidirectional translation between PostgreSQL/Supabase snake_case
 * relational records and frontend camelCase TypeScript domain interfaces.
 *
 * Ensures:
 * - Runtime JSONB validation and safe fallback defaults
 * - Dynamic derivation of project metrics and summaries
 * - Strict type-safety without unsafe casting
 * - Clean boundary protection between persistence schema and UI components
 */

import {
  Project,
  ProjectStatus,
  ProjectPriority,
  Task,
  TaskStatus,
  MilestoneDeadline,
  DesignConceptSpec,
  DesignTokens,
  Client,
  ProjectMetrics,
  DashboardSummary,
} from "@/types/project";

// ── Database Row Interfaces (matching supabase/migrations/0001_initial_schema.sql) ──

export interface ProjectRow {
  id: string;
  user_id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  client: unknown; // JSONB
  status: string;
  priority: string;
  start_date: string;
  deadline_date: string;
  tags: string[] | null;
  featured: boolean;
  created_at: string;
  updated_at: string;
}

export interface MilestoneRow {
  id: string;
  project_id: string;
  user_id: string;
  title: string;
  phase: string;
  due_date: string;
  is_completed: boolean;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

export interface TaskRow {
  id: string;
  project_id: string;
  user_id: string;
  title: string;
  description: string | null;
  status: string;
  priority: string;
  due_date: string;
  assignee: string | null;
  created_at: string;
  updated_at: string;
}

export interface ConceptRow {
  id: string;
  project_id: string;
  user_id: string;
  title: string;
  description: string;
  version: string;
  is_live_generation: boolean;
  generation_model: string | null;
  tokens: unknown; // JSONB
  component_structure: unknown; // JSONB
  raw_concept: unknown | null; // JSONB
  created_at: string;
  updated_at: string;
}

/**
 * Composite row structure when Supabase queries fetch a project with nested relations.
 */
export interface ProjectWithRelationsRow extends ProjectRow {
  tasks?: TaskRow[] | null;
  milestones?: MilestoneRow[] | null;
  concepts?: ConceptRow[] | null;
}

// ── Database Mutation (Insert/Update) Payload Types ─────────────────────────

export interface ProjectInsertRow {
  id?: string;
  user_id?: string;
  slug: string;
  title: string;
  subtitle?: string;
  description?: string;
  client: Record<string, unknown>;
  status?: string;
  priority?: string;
  start_date?: string;
  deadline_date: string;
  tags?: string[];
  featured?: boolean;
}

export interface MilestoneInsertRow {
  id?: string;
  project_id: string;
  user_id?: string;
  title: string;
  phase: string;
  due_date: string;
  is_completed?: boolean;
  sort_order?: number;
}

export interface TaskInsertRow {
  id?: string;
  project_id: string;
  user_id?: string;
  title: string;
  description?: string | null;
  status?: string;
  priority?: string;
  due_date: string;
  assignee?: string | null;
}

export interface ConceptInsertRow {
  id?: string;
  project_id: string;
  user_id?: string;
  title: string;
  description?: string;
  version?: string;
  is_live_generation?: boolean;
  generation_model?: string | null;
  tokens: Record<string, unknown>;
  component_structure: Array<Record<string, unknown>>;
  raw_concept?: Record<string, unknown> | null;
}

// ── Type Guards & Enum Enforcers ─────────────────────────────────────────────

const VALID_PROJECT_STATUSES = new Set<string>([
  "ideation",
  "in_progress",
  "review",
  "completed",
  "archived",
]);

const VALID_PROJECT_PRIORITIES = new Set<string>([
  "low",
  "medium",
  "high",
  "urgent",
]);

const VALID_TASK_STATUSES = new Set<string>([
  "todo",
  "in_progress",
  "done",
]);

const VALID_MILESTONE_PHASES = new Set<string>([
  "Research",
  "Wireframing",
  "Design System",
  "Prototype",
  "Handoff",
]);

export function toValidProjectStatus(val: unknown): ProjectStatus {
  if (typeof val === "string" && VALID_PROJECT_STATUSES.has(val as ProjectStatus)) {
    return val as ProjectStatus;
  }
  return "ideation";
}

export function toValidProjectPriority(val: unknown): ProjectPriority {
  if (typeof val === "string" && VALID_PROJECT_PRIORITIES.has(val as ProjectPriority)) {
    return val as ProjectPriority;
  }
  return "medium";
}

export function toValidTaskStatus(val: unknown): TaskStatus {
  if (typeof val === "string" && VALID_TASK_STATUSES.has(val as TaskStatus)) {
    return val as TaskStatus;
  }
  return "todo";
}

export function toValidMilestonePhase(val: unknown): MilestoneDeadline["phase"] {
  if (typeof val === "string" && VALID_MILESTONE_PHASES.has(val as MilestoneDeadline["phase"])) {
    return val as MilestoneDeadline["phase"];
  }
  return "Research";
}

// ── String Formatting Helpers ───────────────────────────────────────────────

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function generateInitials(name: string): string {
  if (!name || typeof name !== "string") return "CL";
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "CL";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

// ── Client JSONB Validator & Defaults ───────────────────────────────────────

export function validateAndMapClient(clientData: unknown, fallbackId = "client-default"): Client {
  if (typeof clientData !== "object" || clientData === null) {
    return {
      id: fallbackId,
      name: "Private Client",
      industry: "Enterprise Technology",
      avatarInitials: "PC",
    };
  }

  const obj = clientData as Record<string, unknown>;
  const name = typeof obj.name === "string" && obj.name.trim().length > 0
    ? obj.name.trim()
    : "Private Client";

  const industry = typeof obj.industry === "string" && obj.industry.trim().length > 0
    ? obj.industry.trim()
    : "Technology Architecture";

  const id = typeof obj.id === "string" && obj.id.trim().length > 0
    ? obj.id.trim()
    : `client-${slugify(name) || "default"}`;

  const avatarInitials = typeof obj.avatarInitials === "string" && obj.avatarInitials.trim().length > 0
    ? obj.avatarInitials.trim().toUpperCase()
    : generateInitials(name);

  const contactEmail = typeof obj.contactEmail === "string" && obj.contactEmail.includes("@")
    ? obj.contactEmail.trim()
    : undefined;

  return {
    id,
    name,
    industry,
    avatarInitials,
    contactEmail,
  };
}

// ── Design Tokens & Component Structure JSONB Validators ────────────────────

export const DEFAULT_DESIGN_TOKENS: DesignTokens = {
  palette: {
    primary: "#141413",
    secondary: "#2E2D2A",
    accent: "#FF4F00",
    surface: "#F7F5EE",
    background: "#FAF9F5",
  },
  typography: {
    headingFont: "Geist Sans",
    bodyFont: "Geist Mono",
    scaleRatio: "1.25",
  },
  spacingUnit: 4,
  borderRadius: "4px",
};

export function validateAndMapTokens(tokensData: unknown): DesignTokens {
  if (typeof tokensData !== "object" || tokensData === null) {
    return DEFAULT_DESIGN_TOKENS;
  }

  const obj = tokensData as Record<string, unknown>;
  const paletteObj = typeof obj.palette === "object" && obj.palette !== null
    ? (obj.palette as Record<string, unknown>)
    : {};
  const typoObj = typeof obj.typography === "object" && obj.typography !== null
    ? (obj.typography as Record<string, unknown>)
    : {};

  return {
    palette: {
      primary: typeof paletteObj.primary === "string" ? paletteObj.primary : DEFAULT_DESIGN_TOKENS.palette.primary,
      secondary: typeof paletteObj.secondary === "string" ? paletteObj.secondary : DEFAULT_DESIGN_TOKENS.palette.secondary,
      accent: typeof paletteObj.accent === "string" ? paletteObj.accent : DEFAULT_DESIGN_TOKENS.palette.accent,
      surface: typeof paletteObj.surface === "string" ? paletteObj.surface : DEFAULT_DESIGN_TOKENS.palette.surface,
      background: typeof paletteObj.background === "string" ? paletteObj.background : DEFAULT_DESIGN_TOKENS.palette.background,
    },
    typography: {
      headingFont: typeof typoObj.headingFont === "string" ? typoObj.headingFont : DEFAULT_DESIGN_TOKENS.typography.headingFont,
      bodyFont: typeof typoObj.bodyFont === "string" ? typoObj.bodyFont : DEFAULT_DESIGN_TOKENS.typography.bodyFont,
      scaleRatio: typeof typoObj.scaleRatio === "string" ? typoObj.scaleRatio : DEFAULT_DESIGN_TOKENS.typography.scaleRatio,
    },
    spacingUnit: typeof obj.spacingUnit === "number" && !isNaN(obj.spacingUnit)
      ? obj.spacingUnit
      : DEFAULT_DESIGN_TOKENS.spacingUnit,
    borderRadius: typeof obj.borderRadius === "string"
      ? obj.borderRadius
      : DEFAULT_DESIGN_TOKENS.borderRadius,
  };
}

export function validateAndMapComponentStructure(
  structureData: unknown
): DesignConceptSpec["componentStructure"] {
  if (!Array.isArray(structureData)) {
    return [];
  }

  return structureData.map((item, index) => {
    if (typeof item !== "object" || item === null) {
      return {
        name: `Component_${index + 1}`,
        role: "Generic UI element",
        properties: {},
      };
    }

    const obj = item as Record<string, unknown>;
    const propertiesObj = typeof obj.properties === "object" && obj.properties !== null
      ? (obj.properties as Record<string, unknown>)
      : {};

    const cleanProperties: Record<string, string> = {};
    for (const [k, v] of Object.entries(propertiesObj)) {
      if (typeof v === "string" || typeof v === "number" || typeof v === "boolean") {
        cleanProperties[k] = String(v);
      }
    }

    return {
      name: typeof obj.name === "string" && obj.name.trim() ? obj.name.trim() : `Component_${index + 1}`,
      role: typeof obj.role === "string" ? obj.role.trim() : "Interface component",
      properties: cleanProperties,
    };
  });
}

// ── Dynamic Project Metrics & Dashboard Summary derivation ──────────────────

export function calculateProjectMetrics(
  tasks: Task[],
  concepts: DesignConceptSpec[]
): ProjectMetrics {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "done").length;
  const progressPercentage =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  const totalConcepts = concepts.length;

  return {
    totalTasks,
    completedTasks,
    progressPercentage,
    totalConcepts,
    openCritiqueCount: 0,
  };
}

export function calculateDashboardSummary(projects: Project[]): DashboardSummary {
  const activeProjects = projects.filter((p) => p.status === "in_progress").length;
  const inReviewProjects = projects.filter((p) => p.status === "review").length;
  const completedProjects = projects.filter((p) => p.status === "completed").length;

  const totalTasks = projects.reduce((sum, p) => sum + p.metrics.totalTasks, 0);
  const completedTasks = projects.reduce((sum, p) => sum + p.metrics.completedTasks, 0);
  const overallTaskCompletionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  return {
    totalProjects: projects.length,
    activeProjects,
    inReviewProjects,
    completedProjects,
    overallTaskCompletionRate,
    recentProjects: projects.slice(0, 4),
  };
}

// ── Database to Domain Entity Mappers ────────────────────────────────────────

export function toDomainMilestone(row: MilestoneRow): MilestoneDeadline {
  return {
    id: row.id,
    projectId: row.project_id,
    title: row.title,
    phase: toValidMilestonePhase(row.phase),
    dueDate: row.due_date,
    isCompleted: Boolean(row.is_completed),
  };
}

export function toDomainTask(row: TaskRow): Task {
  return {
    id: row.id,
    projectId: row.project_id,
    title: row.title,
    description: row.description ?? undefined,
    status: toValidTaskStatus(row.status),
    priority: toValidProjectPriority(row.priority),
    dueDate: row.due_date,
    assignee: row.assignee ?? undefined,
  };
}

export function toDomainConcept(row: ConceptRow): DesignConceptSpec {
  return {
    id: row.id,
    projectId: row.project_id,
    title: row.title,
    description: row.description || "",
    version: row.version || "v1.0-draft",
    isLiveGeneration: Boolean(row.is_live_generation),
    generationModel: row.generation_model ?? undefined,
    tokens: validateAndMapTokens(row.tokens),
    componentStructure: validateAndMapComponentStructure(row.component_structure),
    createdAt: row.created_at,
  };
}

export function toDomainProject(
  row: ProjectRow | ProjectWithRelationsRow,
  childTasks: TaskRow[] = [],
  childMilestones: MilestoneRow[] = [],
  childConcepts: ConceptRow[] = []
): Project {
  // Support both explicit arguments and joined Supabase relation arrays
  const relationsRow = row as ProjectWithRelationsRow;
  const resolvedTasks = relationsRow.tasks && Array.isArray(relationsRow.tasks)
    ? relationsRow.tasks
    : childTasks;
  const resolvedMilestones = relationsRow.milestones && Array.isArray(relationsRow.milestones)
    ? relationsRow.milestones
    : childMilestones;
  const resolvedConcepts = relationsRow.concepts && Array.isArray(relationsRow.concepts)
    ? relationsRow.concepts
    : childConcepts;

  const domainTasks = resolvedTasks.map(toDomainTask);
  const domainMilestones = resolvedMilestones.map(toDomainMilestone);
  const domainConcepts = resolvedConcepts.map(toDomainConcept);

  const metrics = calculateProjectMetrics(domainTasks, domainConcepts);
  const client = validateAndMapClient(row.client, `client-${row.id.slice(0, 8)}`);

  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    subtitle: row.subtitle || "",
    description: row.description || "",
    client,
    status: toValidProjectStatus(row.status),
    priority: toValidProjectPriority(row.priority),
    startDate: row.start_date,
    deadlineDate: row.deadline_date,
    tags: Array.isArray(row.tags) ? row.tags : [],
    featured: Boolean(row.featured),
    tasks: domainTasks,
    milestones: domainMilestones,
    concepts: domainConcepts,
    metrics,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

// ── Domain Entity to Database Mutation Mappers ──────────────────────────────

export function toDbProject(
  project: Partial<Project> & { title: string; deadlineDate: string },
  userId?: string
): ProjectInsertRow {
  const generatedSlug = project.slug
    ? slugify(project.slug)
    : slugify(project.title) || `project-${Date.now().toString(36)}`;

  return {
    ...(project.id ? { id: project.id } : {}),
    ...(userId ? { user_id: userId } : {}),
    slug: generatedSlug,
    title: project.title.trim(),
    subtitle: project.subtitle?.trim() || "",
    description: project.description?.trim() || "",
    client: project.client ? { ...project.client } : {},
    status: toValidProjectStatus(project.status),
    priority: toValidProjectPriority(project.priority),
    start_date: project.startDate || new Date().toISOString().split("T")[0],
    deadline_date: project.deadlineDate,
    tags: project.tags || [],
    featured: Boolean(project.featured),
  };
}

export function toDbTask(
  task: Partial<Task> & { title: string; projectId: string; dueDate: string },
  userId?: string
): TaskInsertRow {
  return {
    ...(task.id ? { id: task.id } : {}),
    ...(userId ? { user_id: userId } : {}),
    project_id: task.projectId,
    title: task.title.trim(),
    description: task.description?.trim() || null,
    status: toValidTaskStatus(task.status),
    priority: toValidProjectPriority(task.priority),
    due_date: task.dueDate,
    assignee: task.assignee?.trim() || null,
  };
}

export function toDbMilestone(
  milestone: Partial<MilestoneDeadline> & {
    title: string;
    projectId: string;
    dueDate: string;
    phase: MilestoneDeadline["phase"];
  },
  userId?: string,
  sortOrder = 0
): MilestoneInsertRow {
  return {
    ...(milestone.id ? { id: milestone.id } : {}),
    ...(userId ? { user_id: userId } : {}),
    project_id: milestone.projectId,
    title: milestone.title.trim(),
    phase: toValidMilestonePhase(milestone.phase),
    due_date: milestone.dueDate,
    is_completed: Boolean(milestone.isCompleted),
    sort_order: sortOrder,
  };
}

export function toDbConcept(
  concept: DesignConceptSpec,
  rawConcept?: unknown,
  userId?: string
): ConceptInsertRow {
  return {
    ...(concept.id ? { id: concept.id } : {}),
    ...(userId ? { user_id: userId } : {}),
    project_id: concept.projectId,
    title: concept.title.trim(),
    description: concept.description?.trim() || "",
    version: concept.version?.trim() || "v1.0-draft",
    is_live_generation: Boolean(concept.isLiveGeneration),
    generation_model: concept.generationModel || null,
    tokens: { ...concept.tokens },
    component_structure: concept.componentStructure.map((comp) => ({
      name: comp.name,
      role: comp.role,
      properties: { ...comp.properties },
    })),
    raw_concept: typeof rawConcept === "object" && rawConcept !== null ? (rawConcept as Record<string, unknown>) : null,
  };
}
