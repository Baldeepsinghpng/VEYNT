import { DesignConceptSpec } from "./project";

export type TechnicalLiteracy = "low" | "moderate" | "high" | "expert";
export type SpatialDensity = "compact" | "balanced" | "spacious";
export type ConceptStatus = "draft" | "review" | "approved" | "customized";
export type AIProviderType = "mock" | "gemini" | "openai";

export interface BrandIdentity {
  name: string;
  tagline: string;
  ethos: string;
  toneOfVoice: string[];
}

export interface TargetAudience {
  primaryPersona: string;
  technicalLiteracy: TechnicalLiteracy;
  coreNeeds: string[];
}

export interface DesignDirection {
  aestheticKeywords: string[];
  visualPhilosophy: string;
  spatialDensity: SpatialDensity;
}

export interface ColorToken {
  hex: string;
  name: string;
  role: string;
}

export interface ColorPaletteSpec {
  primary: ColorToken;
  secondary: ColorToken;
  accent: ColorToken;
  surface: ColorToken;
  background: ColorToken;
  semantic: {
    success: string;
    warning: string;
    danger: string;
    info: string;
  };
  rationale: string;
}

export interface TypographySpec {
  headingFont: string;
  bodyFont: string;
  monoFont: string;
  scaleRatio: string;
  baseSizePx: number;
  hierarchy: {
    h1: string;
    h2: string;
    body: string;
    caption: string;
  };
}

export interface LayoutRecommendations {
  gridColumns: number;
  maxContentWidth: string;
  containerPadding: string;
  elevationStrategy: string;
  responsiveBreakpoints: {
    mobile: string;
    tablet: string;
    desktop: string;
  };
}

export interface UIComponentSpec {
  id: string;
  name: string;
  category: "navigation" | "data-display" | "input" | "feedback" | "card" | "layout";
  description: string;
  layoutGuidance: string;
  variants: string[];
  editableProps: Record<string, string | number | boolean>;
}

export interface UXPrinciples {
  accessibilityNotes: string[];
  cognitiveLoadRecommendations: string[];
  primaryInteractionPattern: string;
}

export interface ConceptMetadata {
  id: string;
  projectId?: string;
  version: string;
  status: ConceptStatus;
  isMock: boolean;
  provider: AIProviderType;
  modelIdentifier: string;
  provenanceNote: string;
  createdAt: string;
  updatedAt: string;
}

export interface StructuredDesignConcept {
  metadata: ConceptMetadata;
  brandIdentity: BrandIdentity;
  targetAudience: TargetAudience;
  designDirection: DesignDirection;
  palette: ColorPaletteSpec;
  typography: TypographySpec;
  layout: LayoutRecommendations;
  components: UIComponentSpec[];
  uxPrinciples: UXPrinciples;
}

export interface ConceptGenerationInput {
  prompt: string;
  projectDomain?: string;
  targetAudienceHint?: string;
  aestheticTone?:
    | "editorial-minimal"
    | "technical-dense"
    | "warm-approachable"
    | "high-contrast-bold";
  primaryColorPreference?: string;
  projectId?: string;
}

/**
 * Adapter helper to transform a full StructuredDesignConcept into the
 * lighter DesignConceptSpec consumed by the project workspace and card previews.
 */
export function toDesignConceptSpec(
  concept: StructuredDesignConcept,
  projectId: string
): DesignConceptSpec {
  return {
    id: concept.metadata.id,
    projectId,
    title: `${concept.brandIdentity.name} - ${concept.brandIdentity.tagline}`,
    description: concept.designDirection.visualPhilosophy,
    version: concept.metadata.version,
    isLiveGeneration: !concept.metadata.isMock,
    generationModel: `${concept.metadata.provider.toUpperCase()} (${concept.metadata.modelIdentifier})`,
    tokens: {
      palette: {
        primary: concept.palette.primary.hex,
        secondary: concept.palette.secondary.hex,
        accent: concept.palette.accent.hex,
        surface: concept.palette.surface.hex,
        background: concept.palette.background.hex,
      },
      typography: {
        headingFont: concept.typography.headingFont,
        bodyFont: concept.typography.bodyFont,
        scaleRatio: concept.typography.scaleRatio,
      },
      spacingUnit: concept.layout.gridColumns > 8 ? 4 : 8,
      borderRadius:
        concept.designDirection.spatialDensity === "compact" ? "4px" : "8px",
    },
    componentStructure: concept.components.map((comp) => ({
      name: comp.name,
      role: comp.description,
      properties: Object.fromEntries(
        Object.entries(comp.editableProps).map(([k, v]) => [k, String(v)])
      ),
    })),
    createdAt: concept.metadata.createdAt,
  };
}
