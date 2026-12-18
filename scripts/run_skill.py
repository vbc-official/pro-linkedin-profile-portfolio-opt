#!/usr/bin/env python3
"""Python runner and input validator for pro-linkedin-profile-portfolio-opt."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
