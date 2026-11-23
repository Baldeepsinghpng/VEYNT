import { Project, ProjectStatus, DashboardSummary, Client, DesignConceptSpec } from "@/types/project";
import { MOCK_PROJECTS, MOCK_CLIENTS } from "./mock-projects";
import { StructuredDesignConcept, toDesignConceptSpec } from "@/types/concept";

// In-memory working copy to support runtime additions/mutations during demo interactions
let projectsDatabase: Project[] = [...MOCK_PROJECTS];

/**
 * Project repository service providing a clean abstraction over the data store.
 * Allows effortless swapping with Supabase, Prisma, or a REST API in the future.
 */
export const ProjectsService = {
  /**
   * Retrieve all projects, optionally filtered by status, tag, or search keyword.
   */
  async getAllProjects(filters?: {
    status?: ProjectStatus;
    tag?: string;
    search?: string;
  }): Promise<Project[]> {
    let result = [...projectsDatabase];

    if (filters?.status) {
      result = result.filter((p) => p.status === filters.status);
    }

    if (filters?.tag) {
      const normalizedTag = filters.tag.toLowerCase();
      result = result.filter((p) =>
        p.tags.some((t) => t.toLowerCase() === normalizedTag)
      );
    }

    if (filters?.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subtitle.toLowerCase().includes(q) ||
          p.client.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q)
      );
    }

    return result;
  },

  /**
   * Retrieve a project by its unique ID.
   */
  async getProjectById(id: string): Promise<Project | null> {
    const project = projectsDatabase.find((p) => p.id === id);
    return project ? { ...project } : null;
  },

  /**
   * Retrieve a project by its URL slug.
   */
  async getProjectBySlug(slug: string): Promise<Project | null> {
    const project = projectsDatabase.find((p) => p.slug === slug);
    return project ? { ...project } : null;
  },

  /**
   * Retrieve all registered clients.
   */
  async getClients(): Promise<Client[]> {
    return Object.values(MOCK_CLIENTS);
  },

  /**
   * Calculate real-time executive dashboard metrics across the project repository.
   */
  async getDashboardSummary(): Promise<DashboardSummary> {
    const all = projectsDatabase;
    const active = all.filter((p) => p.status === "in_progress").length;
    const inReview = all.filter((p) => p.status === "review").length;
    const completed = all.filter((p) => p.status === "completed").length;

    const totalTasks = all.reduce((sum, p) => sum + p.metrics.totalTasks, 0);
    const completedTasks = all.reduce((sum, p) => sum + p.metrics.completedTasks, 0);
    const overallTaskCompletionRate =
      totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    return {
      totalProjects: all.length,
      activeProjects: active,
      inReviewProjects: inReview,
      completedProjects: completed,
      overallTaskCompletionRate,
      recentProjects: all.slice(0, 4),
    };
  },

  /**
   * Create a new project in the mock database (in-memory persistence).
   */
  async createProject(
    newProjectData: Omit<Project, "id" | "createdAt" | "updatedAt" | "metrics">
  ): Promise<Project> {
    const now = new Date().toISOString();
    const id = `proj-${Date.now().toString(36)}`;

    const project: Project = {
      ...newProjectData,
      id,
      metrics: {
        totalTasks: newProjectData.tasks.length,
        completedTasks: newProjectData.tasks.filter((t) => t.status === "done").length,
        progressPercentage:
          newProjectData.tasks.length > 0
            ? Math.round(
                (newProjectData.tasks.filter((t) => t.status === "done").length /
                  newProjectData.tasks.length) *
                  100
              )
            : 0,
        totalConcepts: newProjectData.concepts.length,
        openCritiqueCount: 0,
      },
      createdAt: now,
      updatedAt: now,
    };

    projectsDatabase = [project, ...projectsDatabase];
    return project;
  },

  /**
   * Reset in-memory database to initial mock seeds (useful for testing/demo resets).
   */
  resetToDefaultSeeds(): void {
    projectsDatabase = [...MOCK_PROJECTS];
  },

  /**
   * Attach a newly generated concept specification to a project.
   */
  async addConceptToProject(
    projectId: string,
    concept: StructuredDesignConcept
  ): Promise<Project | null> {
    const projectIndex = projectsDatabase.findIndex((p) => p.id === projectId);
    if (projectIndex === -1) return null;

    const spec: DesignConceptSpec = toDesignConceptSpec(concept, projectId);
    const existing = projectsDatabase[projectIndex];

    const updatedProject: Project = {
      ...existing,
      concepts: [spec, ...existing.concepts],
      metrics: {
        ...existing.metrics,
        totalConcepts: existing.concepts.length + 1,
      },
      updatedAt: new Date().toISOString(),
    };

    projectsDatabase[projectIndex] = updatedProject;
    return { ...updatedProject };
  },

  /**
   * Edit/update design tokens or component properties on an existing concept spec.
   */
  async updateProjectConcept(
    projectId: string,
    conceptId: string,
    updatedSpec: Partial<DesignConceptSpec>
  ): Promise<Project | null> {
    const projectIndex = projectsDatabase.findIndex((p) => p.id === projectId);
    if (projectIndex === -1) return null;

    const existing = projectsDatabase[projectIndex];
    const conceptIndex = existing.concepts.findIndex((c) => c.id === conceptId);
    if (conceptIndex === -1) return null;

    const updatedConcepts = [...existing.concepts];
    updatedConcepts[conceptIndex] = {
      ...updatedConcepts[conceptIndex],
      ...updatedSpec,
    };

    const updatedProject: Project = {
      ...existing,
      concepts: updatedConcepts,
      updatedAt: new Date().toISOString(),
    };

    projectsDatabase[projectIndex] = updatedProject;
    return { ...updatedProject };
  },
};
