import { ConceptAIProvider } from "../types";
import {
  StructuredDesignConcept,
  ConceptGenerationInput,
  ColorPaletteSpec,
  TypographySpec,
  UIComponentSpec,
} from "@/types/concept";

export class MockConceptProvider implements ConceptAIProvider {
  readonly id = "mock" as const;
  readonly name = "FORMAS Mock Architectural Engine (Demo Mode)";

  isAvailable(): boolean {
    return true; // Always ready, zero external dependencies or API keys required
  }

  async generate(input: ConceptGenerationInput): Promise<StructuredDesignConcept> {
    // Simulate realistic asynchronous model inference delay (300-600ms)
    await new Promise((resolve) => setTimeout(resolve, 400));

    const domain = (input.projectDomain || "General").toLowerCase();
    const promptLower = input.prompt.toLowerCase();
    const tone = input.aestheticTone || "editorial-minimal";

    const timestamp = new Date().toISOString();
    const conceptId = `concept-${Date.now().toString(36)}`;

    // Domain-aware concept synthesis
    const { brand, palette, typography, components, uxPrinciples, layout } =
      this.synthesizeArchetype(domain, promptLower, tone, input.primaryColorPreference);

    return {
      metadata: {
        id: conceptId,
        projectId: input.projectId,
        version: "v1.0-draft",
        status: "draft",
        isMock: true,
        provider: "mock",
        modelIdentifier: "mock-heuristic-v1.4",
        provenanceNote:
          "Generated in Demo Mode (Mock Architectural Engine). All tokens and specs are fully editable.",
        createdAt: timestamp,
        updatedAt: timestamp,
      },
      brandIdentity: brand,
      targetAudience: {
        primaryPersona:
          input.targetAudienceHint ||
          (domain.includes("fintech")
            ? "Quantitative portfolio managers & institutional risk directors"
            : domain.includes("health")
            ? "Clinical trial researchers and bioinformatics oncologists"
            : domain.includes("audio")
            ? "Acoustic engineers, sound designers, and studio producers"
            : "Professional product teams and design system architects"),
        technicalLiteracy: domain.includes("fintech") || domain.includes("health") ? "expert" : "high",
        coreNeeds: [
          "Rapid cognitive assimilation of complex multidimensional data",
          "Distraction-free editorial focus with clear visual hierarchy",
          "Deterministic, high-contrast states across micro-interactions",
        ],
      },
      designDirection: {
        aestheticKeywords: [
          "Restrained Editorial",
          "Warm Monospace",
          "High Data Density",
          "Architectural Spacing",
        ],
        visualPhilosophy: `A synthesized design direction optimized for ${input.prompt.trim()}. Rooted in generous whitespace, warm ivory canvases, and sharp typography hierarchy to reduce cognitive fatigue during prolonged operational focus.`,
        spatialDensity: domain.includes("fintech") ? "compact" : "balanced",
      },
      palette,
      typography,
      layout,
      components,
      uxPrinciples,
    };
  }

  private synthesizeArchetype(
    domain: string,
    prompt: string,
    tone: string,
    customColor?: string
  ) {
    const accentHex = customColor || "#FF4F00"; // Default to restrained electric orange

    // Palette formulation
    const palette: ColorPaletteSpec = {
      primary: { hex: "#181816", name: "Carbon Charcoal", role: "Primary headings & high-contrast text" },
      secondary: { hex: "#575550", name: "Warm Slate", role: "Body typography & muted metadata" },
      accent: { hex: accentHex, name: "Kinetic Accent", role: "Active states, key metrics, and primary triggers" },
      surface: { hex: "#FFFFFF", name: "Pure Surface", role: "Card surfaces and elevated containers" },
      background: { hex: "#FAF9F5", name: "Warm Ivory", role: "Canvas background reducing glare" },
      semantic: {
        success: "#059669",
        warning: "#D97706",
        danger: "#DC2626",
        info: "#2563EB",
      },
      rationale:
        "High-contrast palette calibrated for enterprise readability. Ivory canvas replaces harsh pure white, while the kinetic accent focuses user attention on key actions without visual noise.",
    };

    // Typography formulation
    const typography: TypographySpec = {
      headingFont: "Inter Display",
      bodyFont: "Inter",
      monoFont: "ui-monospace, SFMono-Regular, Menlo, monospace",
      scaleRatio: "1.25",
      baseSizePx: 14,
      hierarchy: {
        h1: "32px / font-semibold tracking-tight",
        h2: "22px / font-medium tracking-tight",
        body: "14px / font-normal leading-relaxed",
        caption: "11px / font-mono text-muted",
      },
    };

    // Layout recommendation
    const layout = {
      gridColumns: 12,
      maxContentWidth: "1280px",
      containerPadding: "24px",
      elevationStrategy: "Hairline borders (1px) with subtle 1px ambient diffusion shadows",
      responsiveBreakpoints: {
        mobile: "375px (single column stack)",
        tablet: "768px (adaptive dual-column pane)",
        desktop: "1280px (full 12-column editorial grid)",
      },
    };

    // Domain-tuned component set
    const components: UIComponentSpec[] = [
      {
        id: "comp-telemetry-strip",
        name: "MetricTelemetryStrip",
        category: "data-display",
        description: "High-density KPI widget highlighting velocity, state changes, and delta badges.",
        layoutGuidance: "Span full width above primary workspace grid.",
        variants: ["Compact", "Standard", "Tabular"],
        editableProps: {
          showSparkline: true,
          density: "balanced",
          refreshIntervalMs: 5000,
        },
      },
      {
        id: "comp-action-ledger",
        name: "InteractiveEntityLedger",
        category: "card",
        description: "Tabular card system with row-level expansion, status indicators, and contextual action menus.",
        layoutGuidance: "Main left pane (8 columns in 12-col grid).",
        variants: ["CardGrid", "DenseTable"],
        editableProps: {
          virtualized: true,
          showStatusDots: true,
          allowQuickEdit: true,
        },
      },
      {
        id: "comp-inspector-panel",
        name: "TokenInspectorDock",
        category: "navigation",
        description: "Collapsible contextual drawer displaying live parameters and detail drilldowns.",
        layoutGuidance: "Right-hand sidebar (4 columns in 12-col grid).",
        variants: ["Floating", "Docked"],
        editableProps: {
          collapsible: true,
          position: "right",
        },
      },
    ];

    const uxPrinciples = {
      accessibilityNotes: [
        "All text tokens guarantee WCAG 2.1 AA (4.5:1 minimum, with 7:1 on primary labels).",
        "Kinetic accent is paired with secondary shape indicators for colorblind accessibility.",
        "Full keyboard navigation with visible focus rings across interactive elements.",
      ],
      cognitiveLoadRecommendations: [
        "Limit simultaneous active notification badges to avoid alarm fatigue.",
        "Use progressive disclosure for secondary attributes in the entity inspector.",
        "Group related data clusters within consistent card boundary hairlines.",
      ],
      primaryInteractionPattern: "Command-driven search combined with direct on-canvas token inspection.",
    };

    // Brand naming formulation
    const brand = {
      name: prompt.length > 25 ? prompt.slice(0, 24).trim() : "Formas Archetype",
      tagline: `Engineered Design Specification for ${domain.toUpperCase()}`,
      ethos: "Clarity over ornamentation. Precision data structures over arbitrary aesthetics.",
      toneOfVoice: ["Objective", "Analytical", "Refined", "Direct"],
    };

    return { brand, palette, typography, components, uxPrinciples, layout };
  }
}
