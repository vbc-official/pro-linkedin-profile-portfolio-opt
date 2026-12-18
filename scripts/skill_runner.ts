import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "477",
  "slug": "pro-linkedin-profile-portfolio-opt",
  "title": "Optimizing LinkedIn Profiles and Developer/Creator Portfolios",
  "description": "Optimizes LinkedIn profiles and personal portfolios to rank higher in recruiter searches, communicate clear positioning, and convert profile visitors into inbound opportunities.",
  "category": "Career, Productivity & Creator",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Current Profile & Portfolio URLs/Text",
      "detail": "Existing LinkedIn headline, About section, Experience entries, and portfolio site copy or project list."
    },
    {
      "field": "Primary Goal & Target Audience",
      "detail": "Objective (e.g., full-time Senior Backend roles, fractional CTO clients, SaaS consulting) and ideal reader."
    },
    {
      "field": "Top 3-5 Flagship Projects",
      "detail": "Details on key shipped projects, problem solved, technical/creative stack, and measurable results."
    },
    {
      "field": "Proof & Credibility Assets",
      "detail": "Awards, open-source metrics, client testimonials, publications, or speaking appearances."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Craft a High-Signal Headline and Banner Concept",
      "actions": [
        "Write a 220-character headline combining Target Role/Identity + Core Specialty + Proof/Value Proposition.",
        "Specify a clean banner visual concept reinforcing domain authority without cluttering the profile photo zone."
      ]
    },
    {
      "stepTitle": "Write a Story-Driven, Keyword-Rich About Section",
      "actions": [
        "Open with a 2-line hook stating your specialty and core impact so readers click 'See more'.",
        "Structure the body into: core strengths, 3 quantified career highlights, technical/domain stack, and a clear contact CTA."
      ]
    },
    {
      "stepTitle": "Align Experience Titles and Featured Artifacts",
      "actions": [
        "Normalize obscure internal titles alongside standard market titles (e.g., 'Member of Technical Staff (Senior Backend Engineer)').",
        "Select 3-4 high-impact items for the Featured section with custom thumbnails and concise outcome captions."
      ]
    },
    {
      "stepTitle": "Structure Portfolio Case Studies (Problem-Action-Result)",
      "actions": [
        "Draft scannable case study templates for the top 3 projects: Context/Problem, Constraints, Architecture/Design Choices, and Outcome.",
        "Audit portfolio navigation, above-the-fold hero copy, mobile readability, and broken or slow demo links."
      ]
    },
    {
      "stepTitle": "Optimize Skills, Endorsements, and Recommendation Prompts",
      "actions": [
        "Curate the top 50 LinkedIn skills prioritizing exact-match recruiter search terms and pin the top 3.",
        "Draft 2 short, low-friction outreach templates for requesting specific peer/manager recommendations."
      ]
    }
  ],
  "rules": [
    "Headline Formula: [Primary Role] | [2-3 Core Specialties/Stack] | [Key Proof or Outcome].",
    "Portfolio 3-Project Rule: Feature 3 deep, polished case studies rather than 12 half-finished weekend demos.",
    "Above-the-Fold Test: Hero section must state Name + Role + Value + Primary CTA without requiring scrolling."
  ],
  "pitfalls": [
    "Using generic buzzwords in the headline ('Passionate learner', 'Seeking new opportunities') that waste prime SEO space.",
    "Writing the About section in the third person, which feels stiff on a social networking platform.",
    "Linking to GitHub repositories that lack a README, screenshots, or setup instructions.",
    "Leaving outdated roles or mismatched job dates between LinkedIn and the PDF resume."
  ],
  "checklist": [
    "3 headline options tailored to recruiter SEO and human positioning.",
    "Ready-to-paste LinkedIn About section and updated Experience descriptions.",
    "3 structured portfolio case study outlines with clear outcomes and visuals.",
    "Featured section plan, Skills priority list, and recommendation request templates."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
