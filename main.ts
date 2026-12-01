import { mkdirSync, writeFileSync } from "node:fs";

// A one-line horoscope for a programmer: Mercury retrogrades into the
// deploy pipeline, and Friday's release has other plans. The horoscope
// voice stays second person, a forecast about the days ahead, with the
// sting saved for the last few words.
const LINE =
  "Mercury retrogrades into your deploy pipeline: Friday's release passes every test, then takes down prod at 4:59pm. Lucky number: 500.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;
mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE, "utf8");
