# Awesome Psychology [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

![resources](https://img.shields.io/badge/resources-47-2dd4bf) ![categories](https://img.shields.io/badge/categories-5-7c6cf0) [![Contributors](https://img.shields.io/github/contributors/hieudoanm/awesome-psychology)](https://github.com/hieudoanm/awesome-psychology/graphs/contributors) [![Stars](https://img.shields.io/github/stars/hieudoanm/awesome-psychology?style=flat)](https://github.com/hieudoanm/awesome-psychology)

![Awesome Psychology — a structured psychology database](assets/branding/svg/og.svg)

A structured, machine-readable catalogue of interactive psychology learning resources.

Discover theory notes, validated self-report scales and cognitive games designed for interactive learning — with stable identifiers, taxonomy and reusable open-data exports.


## Contents

- [Overview](#overview)
- [At a glance](#at-a-glance)
- [Explore categories](#explore-categories)
- [Featured collections](#featured-collections)
- [Featured resources](#featured-resources)
- [News](#news)
- [Resource directory](#resource-directory)
- [Assessment Scales](#assessment-scales)
- [Clinical Notes](#clinical-notes)
- [Cognitive Games](#cognitive-games)
- [Practices](#practices)
- [Theory Notes](#theory-notes)
- [Inclusion criteria](#inclusion-criteria)
- [About](#about)

## Overview

Awesome Psychology is a curated, community-maintained catalogue of interactive psychology learning resources: theory notes, clinical explainers, reflective practices, validated self-report scales and cognitively meaningful games. It is built for students, educators, self-learners, clinicians-in-training and developers exploring how psychological knowledge can be taught interactively.

The catalogue is maintained as structured data — one row per resource in `packages/data/resources.csv` — and rendered both here and on the searchable website. Beyond names, descriptions and links, entries can carry decision metadata such as access cost, license, psychology modality and implementation platform when those facts are supported by authoritative sources. The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

|                  |                  |             |                   |
| ---------------- | ---------------- | ----------- | ----------------- |
| **47** resources | **5** categories | **4** types | **7** collections |

## Explore categories

| Category          | Resources |
| ----------------- | --------: |
| Assessment Scales |         8 |
| Clinical Notes    |         2 |
| Cognitive Games   |        25 |
| Practices         |         3 |
| Theory Notes      |         9 |

## Featured collections

- [Psychology Foundations](https://hieudoanm.github.io/awesome-psychology/collections/psychology-foundations) - Core theory notes spanning biological cognitive developmental and social psychology.
- [Cognitive Theory](https://hieudoanm.github.io/awesome-psychology/collections/cognitive-theory) - Notes on attention learning memory perception and reasoning.
- [Clinical Screening](https://hieudoanm.github.io/awesome-psychology/collections/clinical-screening) - Educational clinical notes and validated screening instruments for anxiety and depression.
- [Personality Relationships and Wellbeing](https://hieudoanm.github.io/awesome-psychology/collections/personality-relationships-wellbeing) - Self-report scales for personality attachment relationship quality closeness and life satisfaction.
- [Attention Training](https://hieudoanm.github.io/awesome-psychology/collections/attention-training) - Interactive games that exercise sustained attention inhibition and visual tracking.
- [Memory Training](https://hieudoanm.github.io/awesome-psychology/collections/memory-training) - Interactive games that exercise working memory recognition and recall.
- [Reasoning Puzzles](https://hieudoanm.github.io/awesome-psychology/collections/reasoning-puzzles) - Logic puzzles planning games and tic-tac-toe variants for reasoning practice.

_Browse all collections on the [website](https://hieudoanm.github.io/awesome-psychology/collections) — maintained in `packages/data/collections.json`._

## Featured resources

- [Big Five Inventory](https://hieudoanm.github.io/awesome-psychology/resources/big-five-inventory) - Measure the five factor personality traits (Assessment).
- [Patient Health Questionnaire](https://hieudoanm.github.io/awesome-psychology/resources/patient-health-questionnaire) - Screen depression symptoms with the PHQ-9 (Assessment).
- [Satisfaction With Life Scale](https://hieudoanm.github.io/awesome-psychology/resources/satisfaction-with-life-scale) - Rate overall life satisfaction with the SWLS (Assessment).
- [Mindfulness](https://hieudoanm.github.io/awesome-psychology/resources/mindfulness) - Present-moment attention evidence and limits (Practice).
- [N-Back](https://hieudoanm.github.io/awesome-psychology/resources/n-back) - Hold and update items in working memory (Game).
- [2048](https://hieudoanm.github.io/awesome-psychology/resources/game-2048) - Merge equal tiles while planning several moves ahead (Game).
- [Sudoku](https://hieudoanm.github.io/awesome-psychology/resources/sudoku) - Complete the grid with row column and box logic (Game).
- [Masyu](https://hieudoanm.github.io/awesome-psychology/resources/masyu) - Draw a loop through pearl constraints (Game).

## News

The [news feed](https://hieudoanm.github.io/awesome-psychology/news) tracks noteworthy announcements and writing across psychology education, assessment, cognitive training and research tooling. Items live in `packages/landing/public/data/news.csv`, sorted newest-first.

## Resource directory

The full catalogue below is generated from `packages/data/resources.csv`. Parenthesised values are labelled decision metadata for access cost, license, implementation platform and psychology modality when available. The [website](https://hieudoanm.github.io/awesome-psychology) adds full-text search across those fields, filtering by type, access, license, modality and platform, structured detail pages, and machine-readable CSV/JSON downloads.

## Assessment Scales

### Personality

- [Big Five Inventory](https://hieudoanm.github.io/awesome-psychology/games/psychology/big-five-inventory/) - Measure the five factor personality traits. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/personality).

### Relationships

- [Dyadic Adjustment Scale](https://hieudoanm.github.io/awesome-psychology/games/psychology/dyadic-adjustment-scale/) - Assess the quality of a relationship. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/relationships).
- [Experiences in Close Relationships](https://hieudoanm.github.io/awesome-psychology/games/psychology/experiences-in-close-relationships/) - Evaluate adult attachment style with the ECR-R. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/relationships).
- [Relationship Closeness Inventory](https://hieudoanm.github.io/awesome-psychology/games/psychology/relationship-closeness-inventory/) - Rate closeness in a specific relationship. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/relationships).

### Wellbeing

- [Satisfaction With Life Scale](https://hieudoanm.github.io/awesome-psychology/games/psychology/satisfaction-with-life/) - Rate overall life satisfaction with the SWLS. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/wellbeing).

### Clinical

- [Generalized Anxiety Disorder Scale](https://hieudoanm.github.io/awesome-psychology/games/psychology/anxiety/generalized-anxiety-disorder/) - Screen anxiety symptoms with the GAD-7. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/wellbeing).
- [Beck Depression Inventory](https://hieudoanm.github.io/awesome-psychology/games/psychology/depression/beck-depression-inventory/) - Screen depression symptoms with the BDI-II. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/wellbeing).
- [Patient Health Questionnaire](https://hieudoanm.github.io/awesome-psychology/games/psychology/depression/patient-health-questionnaire/) - Screen depression symptoms with the PHQ-9. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/wellbeing).

## Clinical Notes

### Anxiety

- [Anxiety](https://hieudoanm.github.io/awesome-psychology/games/psychology/anxiety/) - Clinical anxiety definition screening and treatment. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/wellbeing).

### Depression

- [Depression](https://hieudoanm.github.io/awesome-psychology/games/psychology/depression/) - Clinical depression definition screening and treatment. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:assessment/wellbeing).

## Cognitive Games

### Attention

- [Dino Run](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/attention/dino-run/) - Jump obstacles in a sustained-attention runner. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:attention/cognition).
- [Rock Paper Scissors](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/attention/rock-paper-scissors/) - Respond quickly under changing attention rules. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:attention/cognition).
- [Snake](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/attention/snake/) - Track a moving target while planning ahead. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:attention/cognition).

### Memory

- [Memory Match](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/memory/memory-match/) - Remember card positions and match pairs. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:memory/cognition).
- [N-Back](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/memory/n-back/) - Hold and update items in working memory. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:memory/cognition).
- [Pi](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/memory/pi/) - Memorise and recall digits of pi. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:memory/cognition).
- [Recall](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/memory/recall/) - Study a sequence then recall it from memory. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:memory/cognition).

### Reasoning

- [2048](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/game2048/) - Merge equal tiles while planning several moves ahead. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Lights Out](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/lights-out/) - Toggle lights to solve a constraint puzzle. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Maze](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/maze/) - Navigate a generated maze using spatial reasoning. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Sliding Puzzle](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/sliding-puzzle/) - Reorder tiles through constrained move planning. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Towers](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/towers/) - Solve tower-placement visibility constraints. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).

### Nikoli

- [Fillomino](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/nikoli/fillomino/) - Partition the grid into correctly sized regions. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Heyawake](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/nikoli/heyawake/) - Shade rooms while respecting adjacency constraints. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Masyu](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/nikoli/masyu/) - Draw a loop through pearl constraints. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Norinori](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/nikoli/norinori/) - Shade paired cells in each region. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Nurikabe](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/nikoli/nurikabe/) - Separate numbered islands with a connected wall. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Shikaku](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/nikoli/shikaku/) - Partition the grid into numbered rectangles. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Sudoku](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/nikoli/sudoku/) - Complete the grid with row column and box logic. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).

### Tic-Tac-Toe

- [Classic Tic-Tac-Toe](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/tic-tac-toe/classic/) - Play the classic three-in-a-row strategy game. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Duck Tic-Tac-Toe](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/tic-tac-toe/duck/) - Play tic-tac-toe with a duck-piece twist. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Notakto](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/tic-tac-toe/notakto/) - Avoid completing three in a row. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Reverse Tic-Tac-Toe](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/tic-tac-toe/reverse/) - Win by forcing the usual objective backwards. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [T3 Tic-Tac-Toe](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/tic-tac-toe/t3/) - Play a compact tactical tic-tac-toe variant. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Wild Tic-Tac-Toe](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/tic-tac-toe/wild/) - Play tic-tac-toe with flexible piece ownership. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).

## Practices

### Counselling

- [Counselling](https://hieudoanm.github.io/awesome-psychology/games/psychology/counselling/) - Therapy approaches evidence and professional limits. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:wellbeing).

### Journaling

- [Journaling](https://hieudoanm.github.io/awesome-psychology/games/psychology/journaling/) - Writing as a tool for regulating and understanding. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:wellbeing).

### Mindfulness

- [Mindfulness](https://hieudoanm.github.io/awesome-psychology/games/psychology/mindfulness/) - Present-moment attention evidence and limits. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:attention/wellbeing).

## Theory Notes

### Foundations

- [Biological Psychology](https://hieudoanm.github.io/awesome-psychology/games/psychology/biology/) - Neurons brains and the body behind behaviour. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:behavior/cognition).
- [Cognitive Psychology](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/) - Attention memory and the architecture of thought. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Developmental Psychology](https://hieudoanm.github.io/awesome-psychology/games/psychology/developmental/) - How people change across a lifetime. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:development).
- [Social Psychology](https://hieudoanm.github.io/awesome-psychology/games/psychology/social/) - How other people shape what we think and do. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:behavior).

### Cognitive Psychology

- [Attention](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/attention/) - Selective sustained and divided attention explained. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:attention/cognition).
- [Learning](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/learning/) - How experience changes behaviour and knowledge. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:behavior/cognition).
- [Memory](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/memory/) - Encoding storage and retrieval across memory systems. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:memory/cognition).
- [Perception](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/perception/) - How sensory information becomes meaningful experience. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).
- [Reasoning](https://hieudoanm.github.io/awesome-psychology/games/psychology/cognitive/reasoning/) - Problem solving inference planning and judgement. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:cognition).

---

## Contributing

Help grow the interactive psychology catalogue. Contributions of useful educational notes, evidence-based self-report instruments and cognitively meaningful interactive exercises are welcome — use the resource-specific issue forms to submit a resource, correct metadata or report a stale entry, or add it directly in a pull request.

- Entries live in `packages/data/resources.csv` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in `packages/data/collections.json`.
- The README is generated by `packages/data/scripts/to-readme.ts` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to psychology education, assessment or cognitive training.
- Has a clear, publicly accessible primary source or interactive page.
- Is useful for learning, reflection, screening education or cognitive practice.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the `url` column for duplicates).

## About

Awesome Psychology exists to make interactive psychology learning navigable and computable: a single, structured, openly licensed map of notes, scales and exercises. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community; entries are added and reviewed through resource-specific issue intake and pull requests.

Data sources: `packages/data/resources.csv` (resources), `packages/data/collections.json` (collections). Exports are generated into the landing site, this README and `resources.db` — all reproducible via the scripts in `packages/data/scripts/`.
