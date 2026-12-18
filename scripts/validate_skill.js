#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
