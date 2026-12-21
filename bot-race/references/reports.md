# Charts and reports

## Intermediate round charts

Render an HTML chart after every benchmark (Round 1, Round 2, Round 4, and final if council review changes metrics). Save each file in `<race-dir>/round-<n>-chart.html` (and `final-chart.html` at the end).

### Starter generator script

Copy [`../scripts/render-chart.mjs`](../scripts/render-chart.mjs) into `<race-dir>/render-chart.mjs` during Prepare and adapt it as needed for the repository's metrics (for example, adding a memory group, higher-is-better throughput, or extra scenarios). Run the same script against `<race-dir>/round-<n>.json` after every round so layout, metric order, units, and colors stay identical across rounds without rewriting HTML by hand.

### Visualization rules

- **Series colors and labels.** Assign each competitor one T3 theme chart variable and keep it fixed across every round:
  - Baseline: `var(--muted-foreground)`
  - Racers, in label order: `var(--chart-1)`, `var(--chart-2)`, and so on. Omit `color` in the chart JSON and the script assigns these, plus distinct generated colors past `var(--chart-6)`.
  - Winner badge: `var(--success)`
  Use the neutral racer labels in Round 1 to 4 charts, and reveal model names alongside the racer labels in `final-chart.html`.
- **What to chart.** Show grouped horizontal bar charts (pure HTML/CSS or inline SVG, no external CDN requests) for:
  1. Primary goal / speed scenarios (label whether lower or higher is better, with exact values on bars)
  2. Bundle size delta (bytes and compression method, e.g. Brotli or gzip)
  3. Memory usage delta (when measured)
  4. Correctness badge per racer (`PASS` or `FAIL`)
- **T3 Code rendering.** Follow `html_preview` then `html_render` rules:
  - Self-contained HTML document with inline `<style>` (and optional inline `<script>`).
  - Transparent outer `html`/`body` (no page background color, no outer card border, no side padding).
  - Use theme CSS variables (`--foreground`, `--muted`, `--card`, `--border`, `--chart-1`..`--chart-6`, `--success`, `--destructive`, `--radius`, `--font-sans`, `--font-mono`).
  - Pass the file path to `html_preview` first to verify layout and get `contentHeight`, then pass it to `html_render` with that height.
- **Fallback.** On a host without `html_preview`/`html_render`, save the HTML file in `<race-dir>/`, give its absolute path, and include compact markdown tables in chat.

## Final report

After the fresh `council` review finishes, render `final-chart.html` (if metrics changed since Round 4, or to show the full Round 1 to Final progression) and write the final report in the thread in this order:

1. **Outcome, roster reveal, and winner.** Map each neutral label to its provider and model from `<race-dir>/roster.md`, name the winning racer/model (and which round commit won), why it won, and headline numbers vs. baseline.
2. **Benchmark progression.** Compact table showing Baseline, Round 1, Round 2, Round 4 (mark `skipped` if early exit triggered), and Final (post-council) across the key metrics (correctness, speed, bundle size, memory), labeled with both racer letter and model name. Include the winning commit SHA and exact reproduction command.
3. **How the final solution works.** Concise technical explanation of the architecture and key mechanisms.
4. **Idea provenance.** Bullet list attributing specific mechanisms or fixes to the racer/model and round they came from (for example, "Keyup early-return guard from Racer C (Gemini) Round 2, simplified in Racer B (Codex) Round 4").
5. **Tradeoffs.** What was kept, what was explicitly rejected (with measured cost vs. gain), and any remaining weak scenarios.
6. **Final council review.** Summary of council verdict, fixes applied, and whether any locked-in metric moved (if a metric changed, state the exact delta and the issue that required it).
