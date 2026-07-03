# FitCheck Motion Coach: Real-Time Form Feedback Prototype

FitCheck is a motion-feedback product prototype that turns pose signals into simple form cues, review flags, and progress summaries.

## Problem

Single-user training apps often give either generic encouragement or overly confident correction. A responsible AI assistant should separate observable movement cues from health or medical claims.

## Product Approach

- Uses synthetic motion metrics instead of real biometric data.
- Converts angle and rhythm signals into plain-language coaching cues.
- Labels uncertain frames for user review.
- Avoids diagnosis, injury prediction, or medical advice.

## Demo

Open `index.html`, adjust movement metrics, and generate a form-feedback card.

## Evaluation

- Clarity: cues should be short and actionable.
- Safety: no medical claims are generated.
- Uncertainty: low-confidence movement signals are marked for review.

## Rebuild Notes

The demo uses synthetic metrics only. It contains no personal health records, images, videos, or author information.
