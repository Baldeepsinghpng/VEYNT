import { NextRequest, NextResponse } from "next/server";
import { ProjectsService } from "@/lib/data/projects-service";
import { StructuredDesignConcept } from "@/types/concept";

export async function POST(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const projectId = params.id;
    const body = await req.json();
    const { concept } = body as { concept: StructuredDesignConcept };

    if (!concept || !concept.metadata) {
      return NextResponse.json(
        { success: false, error: "A valid concept object is required." },
        { status: 400 }
      );
    }

    const updatedProject = await ProjectsService.addConceptToProject(
      projectId,
      concept
    );

    if (!updatedProject) {
      return NextResponse.json(
        { success: false, error: `Project with ID ${projectId} not found.` },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      project: updatedProject,
      savedConceptId: concept.metadata.id,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
