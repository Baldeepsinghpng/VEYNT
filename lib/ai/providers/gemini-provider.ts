import { ConceptAIProvider } from "../types";
import {
  StructuredDesignConcept,
  ConceptGenerationInput,
} from "@/types/concept";

const DEFAULT_GEMINI_MODEL = "gemini-3.8-flash";

export class GeminiConceptProvider implements ConceptAIProvider {
  readonly id = "gemini" as const;

  get name(): string {
    const model = process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;
    return `Google Gemini (${model}) (Server Integration)`;
  }

  isAvailable(): boolean {
    // Strictly server-side environment check. Never exposed to browser bundles.
    return !!process.env.GEMINI_API_KEY;
  }

  async generate(input: ConceptGenerationInput): Promise<StructuredDesignConcept> {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new Error(
        "GEMINI_API_KEY is not configured in server environment variables. Please provide the key in .env.local or select Demo/Mock mode."
      );
    }

    const model = process.env.GEMINI_MODEL || DEFAULT_GEMINI_MODEL;

    // Structured prompt tailored for production design systems
    const promptInstructions = `
You are a principal design systems architect. Generate a rigorous, structured design concept specification in JSON matching the exact schema for the following design prompt:
"${input.prompt}"
Domain: ${input.projectDomain || "General Software"}
Tone: ${input.aestheticTone || "editorial-minimal"}
Target Audience Hint: ${input.targetAudienceHint || "Enterprise Users"}
Primary Accent Color Preference: ${input.primaryColorPreference || "#FF4F00"}

The response MUST be valid JSON conforming strictly to the following structure:
{
  "brandIdentity": {
    "name": string,
    "tagline": string,
    "ethos": string,
    "toneOfVoice": string[]
  },
  "targetAudience": {
    "primaryPersona": string,
    "technicalLiteracy": "low" | "moderate" | "high" | "expert",
    "coreNeeds": string[]
  },
  "designDirection": {
    "aestheticKeywords": string[],
    "visualPhilosophy": string,
    "spatialDensity": "compact" | "balanced" | "spacious"
  },
  "palette": {
    "primary": { "hex": string, "name": string, "role": string },
    "secondary": { "hex": string, "name": string, "role": string },
    "accent": { "hex": string, "name": string, "role": string },
    "surface": { "hex": string, "name": string, "role": string },
    "background": { "hex": string, "name": string, "role": string },
    "semantic": {
      "success": string,
      "warning": string,
      "danger": string,
      "info": string
    },
    "rationale": string
  },
  "typography": {
    "headingFont": string,
    "bodyFont": string,
    "monoFont": string,
    "scaleRatio": string,
    "baseSizePx": number,
    "hierarchy": {
      "h1": string,
      "h2": string,
      "body": string,
      "caption": string
    }
  },
  "layout": {
    "gridColumns": number,
    "maxContentWidth": string,
    "containerPadding": string,
    "elevationStrategy": string,
    "responsiveBreakpoints": {
      "mobile": string,
      "tablet": string,
      "desktop": string
    }
  },
  "components": [
    {
      "id": string,
      "name": string,
      "category": "navigation" | "data-display" | "input" | "feedback" | "card" | "layout",
      "description": string,
      "layoutGuidance": string,
      "variants": string[],
      "editableProps": Record<string, string | number | boolean>
    }
  ],
  "uxPrinciples": {
    "accessibilityNotes": string[],
    "cognitiveLoadRecommendations": string[],
    "primaryInteractionPattern": string
  }
}
`;

    try {
      const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
        model
      )}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: promptInstructions }] }],
          generationConfig: {
            responseMimeType: "application/json",
            temperature: 0.25,
          },
        }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(
          `Gemini API (${model}) returned HTTP ${response.status}: ${errorText}`
        );
      }

      const jsonResult = await response.json();
      const rawText =
        jsonResult.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

      // Strip potential markdown code fence wrapping if returned
      const cleanJson = rawText.replace(/^```json\s*|\s*```$/gi, "").trim();
      const parsedData = JSON.parse(cleanJson);

      const timestamp = new Date().toISOString();
      const conceptId = `concept-gemini-${Date.now().toString(36)}`;

      // Return structured response stamped with real Gemini model provenance
      return {
        ...parsedData,
        metadata: {
          id: conceptId,
          projectId: input.projectId,
          version: `v1.0-${model}`,
          status: "draft",
          isMock: false,
          provider: "gemini",
          modelIdentifier: model,
          provenanceNote: `Generated by Google Gemini (${model}) via Server-Side API.`,
          createdAt: timestamp,
          updatedAt: timestamp,
        },
      };
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      throw new Error(`Failed to generate concept with Gemini API: ${message}`);
    }
  }
}
