# AGENTS.md — SatisfactionWithLifeScale

## Commands

```bash
pnpm dev          # Start Next.js dev server
pnpm test         # Run all Jest tests
pnpm tsc --noEmit # TypeScript type check
pnpm lint         # ESLint
```

## Structure

```text
SatisfactionWithLifeScale/
  index.tsx            # Entry component (single step + results)
  utils.ts             # Pure data + scoring (no UI imports)
  components/
    ScaleStep.tsx      # 7-point Likert scale step (reusable)
    ResultsStep.tsx    # Total score card + interpretation band
```

## Instrument

Digital implementation of the **Satisfaction With Life Scale** (SWLS; Diener et
al., 1985). 5 statements, 7-point agree/disagree (1 = strongly disagree … 7 =
strongly agree).

## Scoring

- `computeSwlsScore` sums the 5 ratings (range 5–35, no reverse items)
- `interpretSwlsScore` maps the total to an interpretation band (31–35 Extremely
  satisfied … 5–9 Extremely dissatisfied; 20 Neutral)

## Routes

```tsx
// src/app/games/psychology/satisfaction-with-life/page.tsx — scale tool page
```

## Conventions

1. Arrow functions only — no `function` keyword
2. Explicit types on all exports — never `any`
3. Game logic MUST be pure functions in `utils.ts` — zero UI imports
4. TailwindCSS v4 + DaisyUI v5
5. Icons: `react-icons/pi`
6. Component is standalone (no props)
7. Keep files under 200 lines, functions under 30 lines
8. Mobile-first responsive design

## Validation

`pnpm test` + `pnpm tsc --noEmit` + `pnpm lint` from the repo root; game logic
must stay pure in `utils.ts` (zero UI imports).
