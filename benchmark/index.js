'use strict'

// The fork against content-disposition 2.0.1 on the same calls: operations
// per second for each, and the ratio. Run with `npm run bench`. CI writes
// the table to the job summary.

const fs = require('node:fs')
const { Bench } = require('tinybench')
const fork = require('..')
const reference = require('content-disposition-2.0.1')

const cases = {
  'create, ASCII name': ['create', ['report.pdf']],
  'create, Unicode name': ['create', ['€ rates – 2026.pdf']],
  'parse, quoted name': ['parse', ['attachment; filename="report.pdf"']],
  'parse, extended name': ['parse', ['attachment; filename="EURO rates.pdf"; filename*=UTF-8\'\'%E2%82%AC%20rates.pdf']]
}

async function main() {
  for (const [fn, args] of Object.values(cases)) {
    if (JSON.stringify(fork[fn](...args)) !== JSON.stringify(reference[fn](...args))) {
      throw new Error('different results for ' + fn + JSON.stringify(args))
    }
  }

  const rows = []
  for (const [name, [fn, args]] of Object.entries(cases)) {
    const bench = new Bench({ time: Number(process.env.BENCH_TIME_MS) || 500 })
    bench.add('2.0.1', () => reference[fn](...args))
    bench.add('fork', () => fork[fn](...args))
    await bench.run()
    const [ref, fk] = bench.tasks.map((t) => t.result.throughput.mean)
    rows.push('| ' + name + ' | ' + fmt(ref) + ' | ' + fmt(fk) + ' | ' + (fk / ref).toFixed(2) + 'x |')
  }
  const table = ['| call | 2.0.1 (ops/s) | fork (ops/s) | fork / 2.0.1 |', '|---|---:|---:|---:|']
    .concat(rows)
    .join('\n')
  console.log('Node.js ' + process.version + '\n\n' + table)
  if (process.env.GITHUB_STEP_SUMMARY) {
    fs.appendFileSync(
      process.env.GITHUB_STEP_SUMMARY,
      '### Benchmark, Node.js ' + process.version + '\n\n' + table + '\n'
    )
  }
}

function fmt(n) {
  return Math.round(n).toLocaleString('en-US')
}

main()
