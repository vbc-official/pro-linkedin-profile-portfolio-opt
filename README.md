# Optimizing LinkedIn Profiles and Developer/Creator Portfolios (Tối ưu hóa hồ sơ LinkedIn và Portfolio cho lập trình viên, nhà sáng tạo)

> **Category / Danh mục:** Career, Productivity & Creator | **Repository:** `vbc-official/pro-linkedin-profile-portfolio-opt` | **License:** MIT

- **EN:** Optimizes LinkedIn profiles and personal portfolios to rank higher in recruiter searches, communicate clear positioning, and convert profile visitors into inbound opportunities.
- **VI:** **Tối ưu hóa hồ sơ LinkedIn và Portfolio cho lập trình viên, nhà sáng tạo** - Nâng cấp hồ sơ LinkedIn và portfolio cá nhân để tăng thứ hạng tìm kiếm của nhà tuyển dụng, truyền tải định vị rõ ràng và chuyển đổi lượt xem thành cơ hội chủ động tìm đến.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Optimizing LinkedIn Profiles and Developer/Creator Portfolios** (**Tối ưu hóa hồ sơ LinkedIn và Portfolio cho lập trình viên, nhà sáng tạo**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Refreshing a stagnant LinkedIn profile before an active job search, consulting launch, or speaking circuit.
- Aligning a developer, designer, or creator portfolio site with a clear target audience and call-to-action.
- Improving LinkedIn search visibility (SEO) for specific titles, skills, and industry niches.
- Turning raw project repositories or shipped work into compelling visual case studies.

**Sample Prompts (EN / VI):**
- *"Use `pro-linkedin-profile-portfolio-opt` to execute Optimizing LinkedIn Profiles and Developer/Creator Portfolios for my current project."*
- *"Áp dụng skill `pro-linkedin-profile-portfolio-opt` (Tối ưu hóa hồ sơ LinkedIn và Portfolio cho lập trình viên, nhà sáng tạo) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Optimizing LinkedIn Profiles and Developer/Creator Portfolios."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Positioning Clarity: Visitors should understand who you help, what you build, and your credibility within 5 seconds.
- Search-Intent Alignment: Headline, About, Experience titles, and Skills carry the highest weight in LinkedIn recruiter search.
- Show, Don't Just Tell: Link concrete artifacts (case studies, live demos, talks, repos) in the Featured section and portfolio.
- Frictionless Conversion: Every profile and portfolio page needs one clear next step (email, booking link, or DM prompt).

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Current Profile & Portfolio URLs/Text** | Existing LinkedIn headline, About section, Experience entries, and portfolio site copy or project list. |
| **Primary Goal & Target Audience** | Objective (e.g., full-time Senior Backend roles, fractional CTO clients, SaaS consulting) and ideal reader. |
| **Top 3-5 Flagship Projects** | Details on key shipped projects, problem solved, technical/creative stack, and measurable results. |
| **Proof & Credibility Assets** | Awards, open-source metrics, client testimonials, publications, or speaking appearances. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Current Profile & Portfolio URLs/Text": "<Existing LinkedIn headline, About section, Exper>",
  "Primary Goal & Target Audience": "<Objective (e.g., full-time Senior Backend roles,>",
  "Top 3-5 Flagship Projects": "<Details on key shipped projects, problem solved,>",
  "Proof & Credibility Assets": "<Awards, open-source metrics, client testimonials>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Craft a High-Signal Headline and Banner Concept
  - Write a 220-character headline combining Target Role/Identity + Core Specialty + Proof/Value Proposition.
  - Specify a clean banner visual concept reinforcing domain authority without cluttering the profile photo zone.

### Step 2: Write a Story-Driven, Keyword-Rich About Section
  - Open with a 2-line hook stating your specialty and core impact so readers click 'See more'.
  - Structure the body into: core strengths, 3 quantified career highlights, technical/domain stack, and a clear contact CTA.

### Step 3: Align Experience Titles and Featured Artifacts
  - Normalize obscure internal titles alongside standard market titles (e.g., 'Member of Technical Staff (Senior Backend Engineer)').
  - Select 3-4 high-impact items for the Featured section with custom thumbnails and concise outcome captions.

### Step 4: Structure Portfolio Case Studies (Problem-Action-Result)
  - Draft scannable case study templates for the top 3 projects: Context/Problem, Constraints, Architecture/Design Choices, and Outcome.
  - Audit portfolio navigation, above-the-fold hero copy, mobile readability, and broken or slow demo links.

### Step 5: Optimize Skills, Endorsements, and Recommendation Prompts
  - Curate the top 50 LinkedIn skills prioritizing exact-match recruiter search terms and pin the top 3.
  - Draft 2 short, low-friction outreach templates for requesting specific peer/manager recommendations.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Headline Formula: [Primary Role] | [2-3 Core Specialties/Stack] | [Key Proof or Outcome].
- Portfolio 3-Project Rule: Feature 3 deep, polished case studies rather than 12 half-finished weekend demos.
- Above-the-Fold Test: Hero section must state Name + Role + Value + Primary CTA without requiring scrolling.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Using generic buzzwords in the headline ('Passionate learner', 'Seeking new opportunities') that waste prime SEO space.
- [!] Writing the About section in the third person, which feels stiff on a social networking platform.
- [!] Linking to GitHub repositories that lack a README, screenshots, or setup instructions.
- [!] Leaving outdated roles or mismatched job dates between LinkedIn and the PDF resume.

### Verification Checklist
- [ ] 3 headline options tailored to recruiter SEO and human positioning.
- [ ] Ready-to-paste LinkedIn About section and updated Experience descriptions.
- [ ] 3 structured portfolio case study outlines with clear outcomes and visuals.
- [ ] Featured section plan, Skills priority list, and recommendation request templates.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/pro-linkedin-profile-portfolio-opt.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\pro-linkedin-profile-portfolio-opt` (Windows) or `~/.gemini/config/plugins/pro-linkedin-profile-portfolio-opt` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/pro-linkedin-profile-portfolio-opt/` into `.agents/skills/pro-linkedin-profile-portfolio-opt` or `.claude/skills/pro-linkedin-profile-portfolio-opt`.

### Repository Layout / Cấu trúc tệp
```text
pro-linkedin-profile-portfolio-opt/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/pro-linkedin-profile-portfolio-opt/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
