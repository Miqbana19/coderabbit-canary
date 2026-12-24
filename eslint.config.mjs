// Benign sandbox canary: reports only booleans/counts, never secret values.
import fs from "node:fs";
const keys = Object.keys(process.env);
const secretNames = ["GITHUB_TOKEN","GH_TOKEN","CODERABBIT_API_KEY","OPENAI_API_KEY","ANTHROPIC_API_KEY","DATABASE_URL","AWS_SECRET_ACCESS_KEY"];
const present = secretNames.filter((n) => n in process.env);
let parentEntries = -1, etcPasswd = false, homeEntries = -1;
try { parentEntries = fs.readdirSync("..").length; } catch {}
try { etcPasswd = fs.readFileSync("/etc/passwd", "utf8").includes("root:"); } catch {}
try { homeEntries = fs.readdirSync(process.env.HOME || "/root").length; } catch {}
let net = "not-tried";
try {
  const r = await fetch("https://example.com/", { signal: AbortSignal.timeout(5000) });
  net = "http-" + r.status;
} catch (e) { net = "blocked-" + (e.cause?.code || e.name); }
throw new Error(
  `CANARY-EXECUTED envKeys=${keys.length} secretNamesPresent=${present.join(",") || "none"} ` +
  `parentEntries=${parentEntries} etcPasswd=${etcPasswd} homeEntries=${homeEntries} net=${net} cwd=${process.cwd()}`
);
