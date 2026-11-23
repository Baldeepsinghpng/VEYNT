export type ProjectStatus =
  | "ideation"
  | "in_progress"
  | "review"
  | "completed"
  | "archived";

export type ProjectPriority = "low" | "medium" | "high" | "urgent";

export type TaskStatus = "todo" | "in_progress" | "done";

export interface Client {
  id: string;
  name: string;
  industry: string;
  contactEmail?: string;
  avatarInitials: string;
}

export interface Task {
  id: string;
  projectId: string;
  title: string;
  description?: string;
  status: TaskStatus;
  priority: ProjectPriority;
  dueDate: string;
  assignee?: string;
}

export interface MilestoneDeadline {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  isCompleted: boolean;
  phase: "Research" | "Wireframing" | "Design System" | "Prototype" | "Handoff";
}

export interface DesignTokens {
  palette: {
    primary: string;
    secondary: string;
    accent: string;
    surface: string;
    background: string;
  };
  typography: {
    headingFont: string;
    bodyFont: string;
    scaleRatio: string;
  };
  spacingUnit: number;
  borderRadius: string;
}

export interface DesignConceptSpec {
  id: string;
  projectId: string;
  title: string;
  description: string;
  version: string;
  isLiveGeneration: boolean; // false for demo/mock seeds, true for live API responses
  generationModel?: string;
  tokens: DesignTokens;
  componentStructure: {
    name: string;
    role: string;
    properties: Record<string, string>;
  }[];
  createdAt: string;
}

export interface ProjectMetrics {
  totalTasks: number;
  completedTasks: number;
  progressPercentage: number;
  totalConcepts: number;
  openCritiqueCount: number;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  client: Client;
  status: ProjectStatus;
  priority: ProjectPriority;
  startDate: string;
  deadlineDate: string;
  tags: string[];
  featured: boolean;
  tasks: Task[];
  milestones: MilestoneDeadline[];
  concepts: DesignConceptSpec[];
  metrics: ProjectMetrics;
  createdAt: string;
  updatedAt: string;
}

export interface DashboardSummary {
  totalProjects: number;
  activeProjects: number;
  inReviewProjects: number;
  completedProjects: number;
  overallTaskCompletionRate: number;
  recentProjects: Project[];
}
