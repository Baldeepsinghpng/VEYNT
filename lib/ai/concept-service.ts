import { ConceptAIProvider } from "./types";
import { MockConceptProvider } from "./providers/mock-provider";
import { GeminiConceptProvider } from "./providers/gemini-provider";
import { OpenAIConceptProvider } from "./providers/openai-provider";
import {
  StructuredDesignConcept,
  ConceptGenerationInput,
  AIProviderType,
} from "@/types/concept";

export class ConceptGenerationService {
  private providers: Map<AIProviderType, ConceptAIProvider>;

  constructor() {
    this.providers = new Map();
    // Register available providers
    this.registerProvider(new MockConceptProvider());
    this.registerProvider(new GeminiConceptProvider());
    this.registerProvider(new OpenAIConceptProvider());
  }

  private registerProvider(provider: ConceptAIProvider) {
    this.providers.set(provider.id, provider);
  }

  /**
   * Returns list of configured providers and their current readiness status.
   */
  getAvailableProviders(): {
    id: AIProviderType;
    name: string;
    isAvailable: boolean;
  }[] {
    return Array.from(this.providers.values()).map((p) => ({
      id: p.id,
      name: p.name,
      isAvailable: p.isAvailable(),
    }));
  }

  /**
   * Generate a design concept using the requested provider or falling back gracefully.
   */
  async generateConcept(
    input: ConceptGenerationInput,
    preferredProvider?: AIProviderType
  ): Promise<StructuredDesignConcept> {
    if (!input.prompt || input.prompt.trim().length === 0) {
      throw new Error("A prompt is required to generate a design concept specification.");
    }

    // Determine target provider
    const targetProviderId = preferredProvider || "mock";
    const selectedProvider = this.providers.get(targetProviderId);

    if (selectedProvider && selectedProvider.isAvailable()) {
      return selectedProvider.generate(input);
    }

    // If requested provider is not available, fallback to mock engine with transparent provenance
    const fallbackProvider = this.providers.get("mock")!;
    const concept = await fallbackProvider.generate(input);

    if (preferredProvider && preferredProvider !== "mock") {
      concept.metadata.provenanceNote = `Requested ${preferredProvider.toUpperCase()} was unavailable or unconfigured. Reverted gracefully to Demo Mode (Mock Architectural Engine).`;
    }

    return concept;
  }
}

// Singleton instance for use across server handlers
export const conceptService = new ConceptGenerationService();
