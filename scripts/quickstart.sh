#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="477"
SKILL_SLUG="pro-linkedin-profile-portfolio-opt"
REPO_URL="https://github.com/vbc-official/pro-linkedin-profile-portfolio-opt.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Current Profile & Portfolio URLs/Text" "Existing LinkedIn headline, About section, Experience entries, and portfolio site copy or project list."
  printf '  - %s: %s\n' "Primary Goal & Target Audience" "Objective (e.g., full-time Senior Backend roles, fractional CTO clients, SaaS consulting) and ideal reader."
  printf '  - %s: %s\n' "Top 3-5 Flagship Projects" "Details on key shipped projects, problem solved, technical/creative stack, and measurable results."
  printf '  - %s: %s\n' "Proof & Credibility Assets" "Awards, open-source metrics, client testimonials, publications, or speaking appearances."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] 3 headline options tailored to recruiter SEO and human positioning."
  printf '%s\n' "2. [ ] Ready-to-paste LinkedIn About section and updated Experience descriptions."
  printf '%s\n' "3. [ ] 3 structured portfolio case study outlines with clear outcomes and visuals."
  printf '%s\n' "4. [ ] Featured section plan, Skills priority list, and recommendation request templates."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
