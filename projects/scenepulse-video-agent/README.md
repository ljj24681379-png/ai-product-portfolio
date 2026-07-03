# ScenePulse Video Agent: Multimodal Highlight And Insight Builder

ScenePulse is a multimodal product prototype for turning long videos into highlight candidates, scene labels, and follow-up review tasks.

## Problem

Video teams need fast scene understanding, but auto-generated highlights can be shallow or misleading without human review and source timestamps.

## Product Approach

- Uses synthetic scene metadata to simulate visual, audio, and transcript signals.
- Scores highlight candidates by novelty, clarity, and business value.
- Keeps timestamps attached to every generated insight.
- Sends low-confidence scenes to a review queue.

## Demo

Open `index.html`, select a content goal, and generate a highlight plan with review status.

## Evaluation

- Timestamp traceability: every highlight must point to a scene.
- Editorial control: low-confidence clips require manual review.
- Product fit: selected clips must map to the stated content goal.

## Rebuild Notes

This is a static prototype using synthetic scene data. No real videos, faces, names, or private source files are included.
