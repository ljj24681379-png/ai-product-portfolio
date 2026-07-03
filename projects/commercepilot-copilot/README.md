# CommercePilot Copilot: AI Command Center For Marketplace Operations

CommercePilot is an operations copilot prototype that converts scattered marketplace signals into pricing, inventory, and campaign actions with risk checks.

## Problem

Marketplace teams react to many weak signals: ad cost changes, stock pressure, review themes, seasonal demand, and competitor movement. A useful AI product should recommend actions without hiding uncertainty.

## Product Approach

- Combines synthetic sales, margin, stock, and review signals into an action board.
- Scores each recommendation by impact, confidence, and risk.
- Keeps final approval with the operator.
- Explains why an action should be delayed when evidence is weak.

## Demo

Open `index.html`, adjust scenario inputs, and generate a prioritized operations plan.

## Evaluation

- Actionability: every output must contain an owner, next action, and risk note.
- Safety: risky price changes require approval.
- Explainability: recommendations show the signal mix that created them.

## Rebuild Notes

All data is synthetic and anonymized. No store names, private account data, or source author information is included.
