# Paper Format Copilot: Rule-First Document QA Assistant

Rule-first academic document formatting assistant.

## Problem

Academic formatting tools often overpromise AI editing. The reliable part is deterministic: section detection, title checks, abstract structure, references, and export rules.

## Product Approach

Paper Format Copilot runs rule checks first, then adds AI-style explanations for why a formatting issue matters. If no model key is available, the rule checks still work.

## Demo

Open [index.html](index.html).

## Checks In This Prototype

- title present
- abstract present
- keywords present
- references present
- suspicious heading order
- issue explanation

## Evaluation

The test goal is practical: every sample input should produce stable issue categories and should never silently rewrite academic content.
