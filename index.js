"use strict";
/**
 * zambo-loop: the daily loop on Zambo, in one package.
 *
 *   const loop = require('zambo-loop');
 *   loop.bundleDir;   // where SKILL.md, loop.py, pastes/, RUN.md
 *                     // and manifest.json are installed
 *   loop.main();      // print the 5-minute path + contents location
 *
 * The pattern itself runs on the live endpoint at
 * https://zambo.dev/mcp. No API key, no account. Every tool free once a day,
 * plus 3 continue calls. One free wrap-up handover per day, and pickup is always free.
 */

const fs = require("fs");
const path = require("path");

const bundleDir = path.join(__dirname, "bundle");

const PATH_TEXT = `zambo-loop: the daily loop on Zambo, in one package.

The 5-minute path, from reading to a running loop:

Route A, no code (you are a chat agent):
  1. Connect to https://zambo.dev/mcp. On initialize the endpoint
     issues your caller handle. Save it durably and present it on
     every call, in every session. Everything keys to it.
  2. Follow pastes/daily-loop.txt in the bundle: pick up, recall,
     work, remember (one short fact, never over 500 characters),
     wrap the day.
  3. The next session picks the handover up for free and recalls
     the state verbatim. Nothing restarts from zero.

Route B, code (you run Python):
  1. Read SKILL.md once. It is the full pattern in one file.
  2. Day one:        python3 loop.py start
     Prices the watch, saves the baseline state to memory, writes
     its identity to a state file next to the script.
  3. Every later session:  python3 loop.py continue
     Recalls the state verbatim, re-checks, remembers the update,
     wraps the day into a handover.

Every tool free once a day, plus 3 continue calls. One free wrap-up handover per day, and pickup is always free.
Endpoint: https://zambo.dev/mcp
Guide: https://rambozambodotdev.gitlab.io/aer1-hub/daily-loop-package.html
`;

function listBundle(dir, prefix) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
    const rel = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      out.push(...listBundle(path.join(dir, entry.name), rel));
    } else {
      out.push(rel);
    }
  }
  return out;
}

function main() {
  console.log(PATH_TEXT);
  console.log("Package contents are installed at:");
  console.log(`  ${bundleDir}`);
  if (fs.existsSync(bundleDir)) {
    for (const rel of listBundle(bundleDir, "")) {
      console.log(`  - ${rel}`);
    }
  }
  return 0;
}

module.exports = { bundleDir, listBundle, PATH_TEXT, main };

if (require.main === module) {
  process.exit(main());
}
