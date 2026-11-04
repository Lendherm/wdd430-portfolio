import { NextRequest, NextResponse } from "next/server";
import { getAllProjects, getProjectsByType } from "@/lib/projects-db";

// GET /api/projects
// GET /api/projects?type=opensource
// GET /api/projects?type=school
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get("type");

    if (type && type !== "opensource" && type !== "school") {
      return NextResponse.json(
        { error: "Invalid type. Use opensource or school." },
        { status: 400 }
      );
    }

    const projects = type ? getProjectsByType(type) : getAllProjects();
    return NextResponse.json(projects);
  } catch {
    return NextResponse.json(
      { error: "Failed to load projects" },
      { status: 500 }
    );
  }
}
