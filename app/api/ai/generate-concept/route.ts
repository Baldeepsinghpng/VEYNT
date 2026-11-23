import { NextRequest, NextResponse } from "next/server";
import { conceptService } from "@/lib/ai/concept-service";
import { ConceptGenerationInput, AIProviderType } from "@/types/concept";

export async function GET() {
  try {
    const providers = conceptService.getAvailableProviders();
    return NextResponse.json({
      success: true,
      providers,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const {
      prompt,
      projectDomain,
      targetAudienceHint,
      aestheticTone,
      primaryColorPreference,
      projectId,
      provider,
    } = body as ConceptGenerationInput & { provider?: AIProviderType };

    if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
      return NextResponse.json(
        {
          success: false,
          error: "A valid design prompt is required to generate a specification.",
        },
        { status: 400 }
      );
    }

    const input: ConceptGenerationInput = {
      prompt: prompt.trim(),
      projectDomain,
      targetAudienceHint,
      aestheticTone,
      primaryColorPreference,
      projectId,
    };

    const concept = await conceptService.generateConcept(input, provider);

    return NextResponse.json({
      success: true,
      concept,
      providerUsed: concept.metadata.provider,
      isMock: concept.metadata.isMock,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Internal error";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}
