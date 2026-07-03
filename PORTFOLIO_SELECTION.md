# Project Selection And Rebuild Notes

## Selection Criteria

The ten projects were selected because they cover complementary AI product capabilities:

1. A portfolio product that proves evidence handling, not just presentation.
2. A B2B decision workflow with human approval and auditability.
3. A practical tool with clear input, output, and deterministic fallback.
4. A content safety operations tool with structured rules and risk control.
5. A visual knowledge organization tool that shows AI extraction plus editing.
6. A RAG research workflow with source trails and evidence gaps.
7. A business operations copilot with action ranking and approval risk.
8. A multimodal review workflow with timestamp traceability.
9. A responsible feedback product that avoids unsafe claims.
10. A device-alert triage workflow with explainable incident grouping.

## Final Ten

### ProofOS

Selected as the portfolio homepage because it solves the hiring-side problem directly: reviewers need fast, evidence-backed answers rather than polished claims.

Rebuild direction:
- Replace personal identity with a neutral portfolio owner.
- Use sample project evidence cards.
- Keep citation-aware Q&A and JD-fit logic as the main product value.

### OrgLens Agent

Selected as the strongest enterprise AI PM case because it turns a vague hiring request into a structured organization diagnosis.

Rebuild direction:
- Remove references to original demos and authors.
- Use synthetic organization scenarios.
- Make AI suggestions require human approval.

### Paper Format Copilot

Selected as a reliable small tool because the input-output boundary is testable.

Rebuild direction:
- Present deterministic formatting checks first.
- Add AI-style issue explanation as a non-blocking layer.
- Include sample tests and fallback behavior.

### TrustOps Rule Copilot

Selected for B2B product relevance: rule configuration, audit logs, risk review, and approval workflows are closer to real enterprise AI systems than a generic chatbot.

Rebuild direction:
- Merge the two original prototype ideas into one neutral operations console.
- Use synthetic content safety categories.
- Add conflict checks and approval logs.

### Inspiration Map AI

Selected because it is visually memorable and shows structured output, citation, and human editing.

Rebuild direction:
- Rebuild as one consolidated static app.
- Use neutral sample notes.
- Emphasize editable graph output and source citations.

### SignalDesk Research Agent

Selected because research synthesis is a core AI PM workflow: the system must cite sources, expose confidence, and translate signals into product decisions.

Rebuild direction:
- Use synthetic source snippets.
- Generate a cited research brief with evidence gaps.
- Add next-experiment recommendations.

### CommercePilot Copilot

Selected because operations copilots show AI business value beyond chat: ranking actions, weighing risk, and keeping approval with the operator.

Rebuild direction:
- Use synthetic stock, margin, campaign, and review signals.
- Generate a prioritized operations plan.
- Require human approval for pricing, budget, and inventory decisions.

### ScenePulse Video Agent

Selected because multimodal AI products need timestamp traceability and editorial review, not only generated summaries.

Rebuild direction:
- Use synthetic scene metadata instead of real media.
- Score highlight candidates by confidence and content goal.
- Route low-confidence scenes to manual review.

### FitCheck Motion Coach

Selected because it demonstrates responsible AI boundaries in a sensitive feedback context.

Rebuild direction:
- Use synthetic movement metrics only.
- Generate plain-language form cues.
- Avoid diagnosis, injury prediction, or medical advice.

### CareOps Device Agent

Selected because noisy device alerts are a practical agent-triage use case with clear user control requirements.

Rebuild direction:
- Use synthetic event streams.
- Group related alerts into explainable incidents.
- Recommend reversible owner actions without automatic intervention.

## Projects Not Published

Other materials were not included because they had one or more issues:

- Too dependent on private or unverifiable data.
- Too close to a previous author's original implementation.
- Too broad for a credible first public version.
- High-risk health, hiring, or personal-data claims without enough evaluation evidence.
- Mostly static PRD or prompt content without a runnable demo.
