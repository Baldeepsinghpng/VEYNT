import { NextResponse } from "next/server";
import { ProjectsService } from "@/lib/data/projects-service";

export async function GET() {
  try {
    const projects = await ProjectsService.getAllProjects();
    return NextResponse.json({
      success: true,
      projects,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
