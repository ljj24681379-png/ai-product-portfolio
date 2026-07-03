# CareOps Device Agent: Explainable Alert Triage For Smart Devices

CareOps is a device-alert product prototype that translates noisy smart-device events into clear triage, likely causes, and owner actions.

## Problem

Connected devices produce alerts that are easy to ignore when they lack context. A useful AI layer should explain what changed, what to check next, and when to escalate.

## Product Approach

- Uses synthetic event streams for battery, connectivity, motion, and schedule signals.
- Groups related alerts into one explainable incident.
- Prioritizes owner actions by urgency and reversibility.
- Avoids unsafe claims or automatic intervention.

## Demo

Open `index.html`, choose an alert pattern, and generate a triage card with cause hypotheses and action steps.

## Evaluation

- Noise reduction: related events should be grouped.
- Explainability: each recommendation must include observed signals.
- Control: the system suggests actions but does not execute them.

## Rebuild Notes

All alerts and metrics are synthetic. No real home, device, account, or author information is included.
