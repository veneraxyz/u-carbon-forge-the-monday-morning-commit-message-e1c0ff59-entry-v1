import * as fs from "node:fs";
import * as path from "node:path";

// The Monday Morning Commit Message — one funny git commit message,
// one sentence, explaining why production broke on Monday morning.
// The joke: Friday's deploy survived the whole weekend untouched and
// only fell over the moment real users showed up on Monday.
const MESSAGE: string =
  "fix: revert Friday's deploy — it passed every test except the one where users actually log in on Monday morning";

const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(outputDir, { recursive: true });
fs.writeFileSync(path.join(outputDir, "entry.txt"), MESSAGE, "utf8");
