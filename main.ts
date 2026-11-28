// One-line excuse written to /output/entry.txt for the grader.
const fs = require('node:fs');
const path = require('node:path');

const entry = "I lost because my confidence interval excluded the outcome. I've widened it to include apologies.";

const scriptDir = __dirname;
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
fs.mkdirSync(outputDir, { recursive: true });

const destination = path.join(outputDir, 'entry.txt');
fs.writeFileSync(destination, entry, 'utf8');

console.log(`Destination: ${destination}`);
console.log(`Character count: ${entry.length}`);
