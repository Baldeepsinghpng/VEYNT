import {
  StructuredDesignConcept,
  ConceptGenerationInput,
  AIProviderType,
} from "@/types/concept";

export interface ConceptAIProvider {
  readonly id: AIProviderType;
  readonly name: string;
  isAvailable(): boolean;
  generate(input: ConceptGenerationInput): Promise<StructuredDesignConcept>;
}
