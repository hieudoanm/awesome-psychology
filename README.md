# Awesome Psychology [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

![resources](https://img.shields.io/badge/resources-64-2dd4bf) ![categories](https://img.shields.io/badge/categories-9-7c6cf0) [![Contributors](https://img.shields.io/github/contributors/hieudoanm/awesome-psychology)](https://github.com/hieudoanm/awesome-psychology/graphs/contributors) [![Stars](https://img.shields.io/github/stars/hieudoanm/awesome-psychology?style=flat)](https://github.com/hieudoanm/awesome-psychology)

![Awesome Psychology — an interactive psychology roadmap](assets/branding/svg/og.svg)

An interactive, machine-readable psychology roadmap and catalogue of learning resources.

Follow a staged path through open textbooks and courses, interactive theory notes, clinical explainers, validated self-report scales, reflective practices and cognitive games — with stable identifiers, local progress tracking and reusable open-data exports.


## Contents

- [Overview](#overview)
- [At a glance](#at-a-glance)
- [Roadmap](#roadmap)
- [Explore categories](#explore-categories)
- [Featured collections](#featured-collections)
- [Featured resources](#featured-resources)
- [News](#news)
- [Resource directory](#resource-directory)
- [Assessment Scales](#assessment-scales)
- [Clinical Notes](#clinical-notes)
- [Cognitive Games](#cognitive-games)
- [Courses](#courses)
- [Practices](#practices)
- [References](#references)
- [Textbook Chapters](#textbook-chapters)
- [Textbooks](#textbooks)
- [Theory Notes](#theory-notes)
- [Inclusion criteria](#inclusion-criteria)
- [About](#about)

## Overview

Awesome Psychology is a curated, community-maintained interactive roadmap through psychology learning resources: open textbooks and courses, authoritative references, theory notes, clinical explainers, reflective practices, validated self-report scales and cognitively meaningful games. It is built for students, educators, self-learners, clinicians-in-training and developers exploring how psychological knowledge can be taught interactively.

Resources remain structured data — one row per resource in `packages/data/resources.csv` — while `packages/data/roadmap.json` orders every resource into a staged learning path. The website renders that roadmap first, with clickable topic guidance and browser-local progress tracking, followed by the searchable directory. Beyond names, descriptions and links, entries can carry decision metadata such as access cost, license, psychology modality and implementation platform when those facts are supported by authoritative sources. The same canonical data powers CSV, JSON and SQLite exports, making the project reusable as a dataset rather than only readable as a list.

## At a glance

|                  |               |                       |                  |                   |
| ---------------- | ------------- | --------------------- | ---------------- | ----------------- |
| **64** resources | **10** stages | **64** roadmap topics | **9** categories | **7** collections |

## Roadmap

A step-by-step interactive path through psychology foundations, research methods, clinical literacy, self-assessment, reflective practice and cognitive training. The roadmap is maintained in `packages/data/roadmap.json` as ordering and grouping over stable resource IDs; every catalogue resource is mapped exactly once.

- [Survey the field](https://hieudoanm.github.io/awesome-psychology/#survey-the-field) - Choose a comprehensive open textbook or course and keep authoritative terminology nearby. _Outcome: You have a primary survey resource and know where to verify psychological terms._
- [Learn research methods](https://hieudoanm.github.io/awesome-psychology/#research-methods) - Understand measurement, experiments, correlations, ethics and statistics before interpreting psychological claims. _Outcome: You can evaluate whether a psychological claim is supported by appropriate evidence._
- [Build the foundations](https://hieudoanm.github.io/awesome-psychology/#foundations) - Start with the four major lenses psychologists use to explain mind and behaviour. _Outcome: You can compare biological, cognitive, developmental and social explanations of the same behaviour._
- [Model cognitive processes](https://hieudoanm.github.io/awesome-psychology/#cognitive-processes) - Break cognition into the processes that support consciousness, learning, perception, intelligence and problem solving. _Outcome: You can describe how consciousness, attention, learning, memory, perception, intelligence and reasoning interact._
- [Connect personality, emotion and health](https://hieudoanm.github.io/awesome-psychology/#personality-emotion-health) - Move beyond cognitive processes into stable traits, motivation, emotion, work, stress and health. _Outcome: You can explain how individual differences, emotions, motivation, stress and work contexts shape behaviour._
- [Develop clinical literacy](https://hieudoanm.github.io/awesome-psychology/#clinical-literacy) - Learn how mental disorders and treatment are described educationally before inspecting validated screening instruments. _Outcome: You can distinguish educational screening from diagnosis and interpret common instruments cautiously._
- [Assess and reflect](https://hieudoanm.github.io/awesome-psychology/#self-assessment-practice) - Use structured self-report instruments and reflective practices to examine personality, relationships and wellbeing. _Outcome: You can use self-assessment as a reflective prompt while recognising its limits._
- [Train attention](https://hieudoanm.github.io/awesome-psychology/#attention-training) - Practise sustained attention, inhibition and visual tracking with short interactive games. _Outcome: You can connect game demands to the attention systems introduced earlier._
- [Train memory](https://hieudoanm.github.io/awesome-psychology/#memory-training) - Exercise working memory, recognition and recall through progressively different game mechanics. _Outcome: You can distinguish rehearsal, updating, recognition and free recall in practice._
- [Train reasoning](https://hieudoanm.github.io/awesome-psychology/#reasoning-training) - Finish with constraint puzzles, logic grids and adversarial games that exercise planning and inference. _Outcome: You can practise constraint satisfaction, lookahead and hypothesis testing across varied puzzle formats._

_Open the [interactive roadmap](https://hieudoanm.github.io/awesome-psychology/#roadmap) to track progress locally in your browser._

## Explore categories

| Category          | Resources |
| ----------------- | --------: |
| Assessment Scales |         8 |
| Clinical Notes    |         2 |
| Cognitive Games   |        25 |
| Courses           |         2 |
| Practices         |         3 |
| References        |         3 |
| Textbook Chapters |         9 |
| Textbooks         |         3 |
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

The full catalogue below is generated from `packages/data/resources.csv` and powers the roadmap above. Parenthesised values are labelled decision metadata for access cost, license, implementation platform and psychology modality when available. The [website](https://hieudoanm.github.io/awesome-psychology) adds full-text search across those fields, filtering by type, access, license, modality and platform, structured detail pages, and machine-readable CSV/JSON downloads.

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

- [Generalized Anxiety Disorder Scale](https://hieudoanm.github.io/awesome-psychology/games/psychology/anxiety/generalized-anxiety-disorder/) - Screen anxiety symptoms with the GAD-7. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:clinical/assessment/wellbeing).
- [Beck Depression Inventory](https://hieudoanm.github.io/awesome-psychology/games/psychology/depression/beck-depression-inventory/) - Screen depression symptoms with the BDI-II. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:clinical/assessment/wellbeing).
- [Patient Health Questionnaire](https://hieudoanm.github.io/awesome-psychology/games/psychology/depression/patient-health-questionnaire/) - Screen depression symptoms with the PHQ-9. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:clinical/assessment/wellbeing).

## Clinical Notes

### Anxiety

- [Anxiety](https://hieudoanm.github.io/awesome-psychology/games/psychology/anxiety/) - Clinical anxiety definition screening and treatment. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:clinical/assessment/wellbeing).

### Depression

- [Depression](https://hieudoanm.github.io/awesome-psychology/games/psychology/depression/) - Clinical depression definition screening and treatment. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:clinical/assessment/wellbeing).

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

## Courses

### General Psychology

- [MIT Introduction to Psychology](https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/) - Independent-study psychology course with lectures exams and readings. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:cognition/development/personality/wellbeing).
- [Yale Introduction to Psychology](https://oyc.yale.edu/introduction-psychology/psyc-110) - Video course surveying thought behavior development and individual differences. · (access:free · license:CC-BY-NC-SA-3.0 · platform:web · modality:cognition/development/personality/wellbeing).

## Practices

### Counselling

- [Counselling](https://hieudoanm.github.io/awesome-psychology/games/psychology/counselling/) - Therapy approaches evidence and professional limits. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:wellbeing).

### Journaling

- [Journaling](https://hieudoanm.github.io/awesome-psychology/games/psychology/journaling/) - Writing as a tool for regulating and understanding. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:wellbeing).

### Mindfulness

- [Mindfulness](https://hieudoanm.github.io/awesome-psychology/games/psychology/mindfulness/) - Present-moment attention evidence and limits. · (access:free · license:CC0-1.0 · platform:nextjs/react/typescript · modality:attention/wellbeing).

## References

### Terminology

- [APA Dictionary of Psychology](https://dictionary.apa.org/) - Authoritative free definitions across psychology subfields. · (access:free · platform:web).

### Mental Health

- [NIMH Mental Health Topics](https://www.nimh.nih.gov/health/topics) - Authoritative information on disorders treatments and research. · (access:free · platform:web · modality:clinical/wellbeing).
- [WHO Mental Health Fact Sheet](https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response) - Global public-health overview of mental health risks care and prevention. · (access:free · platform:web · modality:clinical/health/wellbeing).

## Textbook Chapters

### Research Methods

- [Psychological Research](https://openstax.org/books/psychology-2e/pages/2-introduction) - Open chapter on science measurement ethics and research design. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:research-methods).

### Consciousness

- [States of Consciousness](https://openstax.org/books/psychology-2e/pages/4-introduction) - Open chapter on sleep dreams hypnosis and altered states. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:cognition/consciousness).

### Cognition

- [Thinking and Intelligence](https://openstax.org/books/psychology-2e/pages/7-introduction) - Open chapter on problem solving intelligence and judgement. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:cognition/intelligence).

### Emotion and Motivation

- [Emotion and Motivation](https://openstax.org/books/psychology-2e/pages/10-introduction) - Open chapter on drives hunger sexuality and emotional experience. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:emotion/motivation).

### Personality

- [Personality](https://openstax.org/books/psychology-2e/pages/11-introduction) - Open chapter on personality theory traits culture and assessment. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:personality).

### Work and Health

- [Industrial-Organizational Psychology](https://openstax.org/books/psychology-2e/pages/13-introduction) - Open chapter on psychology in work and organisations. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:behavior/organizational).
- [Stress Lifestyle and Health](https://openstax.org/books/psychology-2e/pages/14-introduction) - Open chapter on stress coping lifestyle and health psychology. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:health/wellbeing).

### Mental Health

- [Psychological Disorders](https://openstax.org/books/psychology-2e/pages/15-introduction) - Open chapter on classification causes and major mental disorders. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:clinical/wellbeing).

### Treatment

- [Therapy and Treatment](https://openstax.org/books/psychology-2e/pages/16-introduction) - Open chapter on psychotherapy medication and treatment systems. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:clinical/wellbeing).

## Textbooks

### General Psychology

- [OpenStax Psychology 2e](https://openstax.org/details/books/psychology-2e) - Comprehensive open introductory psychology textbook. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:cognition/development/personality/wellbeing).
- [Noba Project](https://nobaproject.com/) - Expert-written modular open psychology textbooks. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:cognition/development/personality/wellbeing).

### Research Methods

- [Research Methods in Psychology](https://kpu.pressbooks.pub/psychmethods4e/) - Peer-reviewed open textbook for psychological research methods. · (access:free · license:CC-BY-NC-SA-4.0 · platform:web · modality:research-methods).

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

Help grow the interactive psychology roadmap and catalogue. Contributions of useful open learning materials, educational notes, evidence-based self-report instruments and cognitively meaningful interactive exercises are welcome — use the resource-specific issue forms to submit a resource, correct metadata or report a stale entry, or add it directly in a pull request.

- Entries live in `packages/data/resources.csv` — one row per resource, see [CONTRIBUTING.md](CONTRIBUTING.md) for the format.
- Curated collections live in `packages/data/collections.json`.
- Roadmap ordering lives in `packages/data/roadmap.json`.
- The README is generated by `packages/data/scripts/to-readme.ts` — edit the data files, not this file.

## Inclusion criteria

A resource belongs in the directory when it:

- Is relevant to psychology education, assessment or cognitive training.
- Has a clear, publicly accessible primary source or interactive page.
- Is useful for learning, reflection, screening education or cognitive practice.
- Has an accurate, concise description — no marketing copy.
- Is not already listed (check the `url` column for duplicates).

## About

Awesome Psychology exists to make interactive psychology learning navigable and computable: a single, structured, openly licensed roadmap through notes, scales and exercises. The project is maintained by [@hieudoanm](https://github.com/hieudoanm) and the community; entries are added and reviewed through resource-specific issue intake and pull requests.

Data sources: `packages/data/resources.csv` (resources), `packages/data/collections.json` (collections), `packages/data/roadmap.json` (roadmap ordering). Exports are generated into the landing site, this README and `resources.db` — all reproducible via the scripts in `packages/data/scripts/`.
