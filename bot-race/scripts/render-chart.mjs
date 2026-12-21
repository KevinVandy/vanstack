#!/usr/bin/env node
/**
 * Starter chart generator for bot-race intermediate and final reports.
 * Copy into the race directory (for example /tmp/bot-race-<id>/render-chart.mjs)
 * and adapt metrics, units, or sections as needed for the repository.
 *
 * Usage:
 *   node render-chart.mjs <input.json> <output.html>
 *
 * Expected JSON shape, with one "racers" entry per racer (any number; colors are assigned when omitted):
 * {
 *   "title": "Round 2 Benchmark",
 *   "subtitle": "Lower is better for latency and bundle delta",
 *   "racers": [
 *     { "id": "baseline", "label": "Baseline", "color": "var(--muted-foreground, #71717a)", "tests": "PASS" },
 *     { "id": "racer-a", "label": "Racer A", "tests": "PASS" },
 *     { "id": "racer-b", "label": "Racer B", "tests": "PASS", "winner": false }
 *   ],
 *   "groups": [
 *     {
 *       "name": "Speed (us/op, lower is better)",
 *       "unit": "us",
 *       "lowerIsBetter": true,
 *       "scenarios": [
 *         { "label": "Typing (1,000 shortcuts)", "values": { "baseline": 184, "racer-a": 18, "racer-b": 13 } }
 *       ]
 *     },
 *     {
 *       "name": "Bundle size delta (Brotli bytes, lower is better)",
 *       "unit": "B",
 *       "signed": true,
 *       "lowerIsBetter": true,
 *       "scenarios": [
 *         { "label": "Core entry", "values": { "baseline": 0, "racer-a": -40, "racer-b": 332 } }
 *       ]
 *     }
 *   ]
 * }
 */

import fs from 'node:fs'

const [, , inputPath, outputPath] = process.argv
if (!inputPath || !outputPath) {
  console.error('Usage: node render-chart.mjs <input.json> <output.html>')
  process.exit(1)
}

const data = JSON.parse(fs.readFileSync(inputPath, 'utf8'))

const DEFAULT_COLORS = [
  'var(--chart-1, #2563eb)',
  'var(--chart-2, #16a34a)',
  'var(--chart-3, #d97706)',
  'var(--chart-4, #9333ea)',
  'var(--chart-5, #0891b2)',
  'var(--chart-6, #e11d48)',
]

const resolveColor = (racer, racerIndex) => {
  if (racer.color) return racer.color
  if (racer.id === 'baseline') return 'var(--muted-foreground, #71717a)'
  if (racerIndex < DEFAULT_COLORS.length) return DEFAULT_COLORS[racerIndex]
  // Golden-angle steps keep hues distinct for any number of extra racers.
  return `hsl(${Math.round((racerIndex * 137.508) % 360)} 65% 50%)`
}

const racerColorMap = new Map()
let nonBaselineIdx = 0
for (const r of data.racers) {
  racerColorMap.set(r.id, resolveColor(r, r.id === 'baseline' ? 0 : nonBaselineIdx++))
}

const esc = (s) =>
  String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')

const formatVal = (val, unit = '', signed = false) => {
  if (val == null || Number.isNaN(val)) return 'N/A'
  const sign = signed && val > 0 ? '+' : ''
  return `${sign}${val}${unit ? ` ${unit}` : ''}`
}

const legendHtml = data.racers
  .map((r) => {
    const badgeClass =
      r.tests === 'PASS' ? 'badge pass' : r.tests === 'FAIL' ? 'badge fail' : 'badge'
    const winTag = r.winner ? '<span class="badge win">WINNER</span>' : ''
    return `<div class="legend-item">
      <span class="swatch" style="background:${esc(racerColorMap.get(r.id))}"></span>
      <span class="legend-label">${esc(r.label)}</span>
      ${r.tests ? `<span class="${badgeClass}">${esc(r.tests)}</span>` : ''}
      ${winTag}
    </div>`
  })
  .join('\n')

const groupsHtml = data.groups
  .map((group) => {
    const isSigned = Boolean(group.signed)
    const scenariosHtml = group.scenarios
      .map((scenario) => {
        const allNums = data.racers
          .map((r) => scenario.values[r.id])
          .filter((v) => typeof v === 'number' && !Number.isNaN(v))
        const maxAbs = Math.max(...allNums.map((v) => Math.abs(v)), 1)

        // Compute best value among passing, non-baseline candidates only.
        const passingNums = data.racers
          .filter((r) => r.id !== 'baseline' && r.tests !== 'FAIL')
          .map((r) => scenario.values[r.id])
          .filter((v) => typeof v === 'number' && !Number.isNaN(v))
        const bestVal =
          passingNums.length > 0
            ? group.lowerIsBetter === false
              ? Math.max(...passingNums)
              : Math.min(...passingNums)
            : null

        const barsHtml = data.racers
          .map((r) => {
            const val = scenario.values[r.id]
            const valid = typeof val === 'number' && !Number.isNaN(val)
            const color = racerColorMap.get(r.id)
            const isBest =
              valid &&
              bestVal !== null &&
              val === bestVal &&
              r.id !== 'baseline' &&
              r.tests !== 'FAIL'

            let trackHtml
            if (isSigned) {
              const halfPct = valid && val !== 0 ? Math.max((Math.abs(val) / maxAbs) * 50, 1.5) : 0
              const leftPct = valid && val < 0 ? 50 - halfPct : 50
              const fillHtml =
                halfPct > 0
                  ? `<div class="bar-fill signed" style="left:${leftPct.toFixed(1)}%;width:${halfPct.toFixed(1)}%;background:${esc(color)}"></div>`
                  : ''
              trackHtml = `<div class="bar-track signed-track"><div class="zero-axis"></div>${fillHtml}</div>`
            } else {
              const pct = valid && val !== 0 ? Math.max((Math.abs(val) / maxAbs) * 100, 1.5) : 0
              const fillHtml =
                pct > 0
                  ? `<div class="bar-fill" style="width:${pct.toFixed(1)}%;background:${esc(color)}"></div>`
                  : ''
              trackHtml = `<div class="bar-track">${fillHtml}</div>`
            }

            return `<div class="bar-row">
              <div class="bar-name">${esc(r.label)}</div>
              ${trackHtml}
              <div class="bar-val${isBest ? ' best-val' : ''}">${esc(formatVal(val, group.unit, isSigned))}</div>
            </div>`
          })
          .join('\n')

        return `<div class="scenario">
          <div class="scenario-title">${esc(scenario.label)}</div>
          ${barsHtml}
        </div>`
      })
      .join('\n')

    return `<section class="group">
      <h2>${esc(group.name)}</h2>
      ${scenariosHtml}
    </section>`
  })
  .join('\n')

const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${esc(data.title || 'Bot race benchmark')}</title>
<style>
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: transparent;
    color: var(--foreground, #18181b);
    font-family: var(--font-sans, system-ui, -apple-system, sans-serif);
    font-size: 13px;
    line-height: 1.4;
  }
  .wrap {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }
  .header h1 {
    margin: 0 0 2px 0;
    font-size: 15px;
    font-weight: 600;
  }
  .subtitle {
    color: var(--muted-foreground, #71717a);
    font-size: 12px;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 16px;
    padding: 10px 12px;
    background: var(--card, #ffffff);
    border: 1px solid var(--border, #e4e4e7);
    border-radius: var(--radius, 8px);
  }
  .legend-item {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .swatch {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    flex-shrink: 0;
  }
  .legend-label { font-weight: 500; }
  .badge {
    font-family: var(--font-mono, ui-monospace, monospace);
    font-size: 10px;
    padding: 1px 5px;
    border-radius: 4px;
    border: 1px solid var(--border, #e4e4e7);
    color: var(--muted-foreground, #71717a);
  }
  .badge.pass { color: var(--success, #16a34a); border-color: var(--success, #16a34a); }
  .badge.fail { color: var(--destructive, #dc2626); border-color: var(--destructive, #dc2626); }
  .badge.win { background: var(--success, #16a34a); color: var(--background, #ffffff); border-color: var(--success, #16a34a); font-weight: 600; }
  .group {
    background: var(--card, #ffffff);
    border: 1px solid var(--border, #e4e4e7);
    border-radius: var(--radius, 8px);
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
  }
  .group h2 {
    margin: 0;
    font-size: 13px;
    font-weight: 600;
    color: var(--foreground, #18181b);
  }
  .scenario {
    display: flex;
    flex-direction: column;
    gap: 5px;
  }
  .scenario-title {
    font-size: 12px;
    color: var(--muted-foreground, #71717a);
    font-weight: 500;
  }
  .bar-row {
    display: grid;
    grid-template-columns: 78px 1fr 78px;
    align-items: center;
    gap: 8px;
  }
  .bar-name {
    font-size: 12px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  .bar-track {
    position: relative;
    height: 14px;
    background: var(--muted, #f4f4f5);
    border-radius: 3px;
    overflow: hidden;
  }
  .bar-fill {
    height: 100%;
    border-radius: 3px;
  }
  .bar-fill.signed {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .zero-axis {
    position: absolute;
    left: 50%;
    top: 0;
    bottom: 0;
    width: 1px;
    background: var(--border, #d4d4d8);
    z-index: 1;
  }
  .bar-val {
    font-family: var(--font-mono, ui-monospace, monospace);
    font-size: 11px;
    text-align: right;
    color: var(--muted-foreground, #71717a);
    white-space: nowrap;
  }
  .bar-val.best-val {
    color: var(--foreground, #18181b);
    font-weight: 600;
  }
</style>
</head>
<body>
  <div class="wrap">
    <div class="header">
      <h1>${esc(data.title || 'Bot race benchmark')}</h1>
      ${data.subtitle ? `<div class="subtitle">${esc(data.subtitle)}</div>` : ''}
    </div>
    <div class="legend">${legendHtml}</div>
    ${groupsHtml}
  </div>
</body>
</html>
`

fs.writeFileSync(outputPath, html, 'utf8')
console.log(`Wrote ${outputPath}`)
