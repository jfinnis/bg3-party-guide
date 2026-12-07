#!/usr/bin/env node
/**
 * Publish bg3-guide to Cloudflare Pages.
 *
 *   node scripts/publish.mjs              # build + deploy
 *   node scripts/publish.mjs --no-deploy  # build only
 *   node scripts/publish.mjs --check      # read-only credential/project check
 *   node scripts/publish.mjs --check --create  # create the project if missing
 *
 * Credentials come from the environment or a gitignored .env at the repo root.
 * The local vite and wrangler binaries are used so versions match the lockfile.
 */

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ENV_FILE = resolve(ROOT, ".env");
const DIST_DIR = "dist";
const REQUIRED_KEYS = [
  "CLOUDFLARE_API_TOKEN",
  "CLOUDFLARE_ACCOUNT_ID",
  "PAGES_PROJECT",
];

const USAGE = `
bg3-guide publisher

  npm run publish                 build, then upload dist/ to Cloudflare Pages
  npm run publish -- --no-deploy  build only, leave dist/ on disk
  npm run cf:check                verify token, account and project exist
  npm run cf:check:create         same, creating the project if it is missing

Credentials (in the shell or in .env):
  CLOUDFLARE_API_TOKEN   Account → Cloudflare Pages → Edit
  CLOUDFLARE_ACCOUNT_ID  Cloudflare dashboard account home
  PAGES_PROJECT          becomes https://<project>.pages.dev
`.trim();

function log(msg) {
  process.stdout.write(`${msg}\n`);
}

function fail(msg) {
  process.stderr.write(`\n✖ ${msg}\n`);
  process.exit(1);
}

// ---------------------------------------------------------------- env loading

/** Minimal .env parser: KEY=value, # comments, optional surrounding quotes. */
function parseEnvFile(text) {
  const out = {};
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    let value = line.slice(eq + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    if (key) out[key] = value;
  }
  return out;
}

/** Load .env without clobbering anything already exported in the shell. */
function loadEnv() {
  if (!existsSync(ENV_FILE)) return;
  const parsed = parseEnvFile(readFileSync(ENV_FILE, "utf8"));
  for (const [key, value] of Object.entries(parsed)) {
    if (process.env[key] === undefined) process.env[key] = value;
  }
}

/** Report every missing key at once, not one per run. */
function requireEnv() {
  const missing = REQUIRED_KEYS.filter((key) => !process.env[key]);
  if (missing.length > 0) {
    fail(
      `Missing ${missing.length === 1 ? "credential" : "credentials"}: ${missing.join(", ")}\n` +
        `  Copy .env.example to .env and fill it in, or export them in your shell.\n` +
        `  Nothing was deleted — any existing build in ${DIST_DIR}/ is still on disk.`,
    );
  }
  return {
    token: process.env.CLOUDFLARE_API_TOKEN,
    account: process.env.CLOUDFLARE_ACCOUNT_ID,
    project: process.env.PAGES_PROJECT,
  };
}

// ----------------------------------------------------------------- subprocess

function localBin(name) {
  const bin = resolve(ROOT, "node_modules", ".bin", name);
  if (!existsSync(bin)) {
    fail(
      `Missing local ${name}. Run \`npm install\` in ${ROOT} so the pinned version is used.`,
    );
  }
  return bin;
}

function run(label, command, args, extraEnv = {}) {
  log(`→ ${label}…`);
  const result = spawnSync(command, args, {
    cwd: ROOT,
    encoding: "utf8",
    env: { ...process.env, ...extraEnv },
  });
  const output = `${result.stdout || ""}${result.stderr || ""}`;
  if (result.error) {
    process.stderr.write(`${output}\n`);
    fail(`${label} could not start: ${result.error.message}`);
  }
  if (result.status !== 0) {
    // Buffered output is only useful when something breaks.
    process.stderr.write(`${output}\n`);
    fail(`${label} failed (exit ${result.status}).`);
  }
  return output;
}

// ------------------------------------------------------------------ API check

function projectApiUrl({ account, project }) {
  return (
    `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}` +
    `/pages/projects/${encodeURIComponent(project)}`
  );
}

async function fetchProject(creds) {
  const res = await fetch(projectApiUrl(creds), {
    headers: {
      Authorization: `Bearer ${creds.token}`,
      Accept: "application/json",
    },
  });
  const text = await res.text();
  let body = null;
  try {
    body = JSON.parse(text);
  } catch {
    body = null;
  }
  return { status: res.status, body, text };
}

function cloudflareErrors(body) {
  if (!body || !Array.isArray(body.errors) || body.errors.length === 0) return null;
  return body.errors.map((e) => e.message || String(e)).join("; ");
}

async function checkProject(creds, { create = false, quiet = false } = {}) {
  if (!quiet) log(`→ Checking project "${creds.project}"…`);
  let { status, body, text } = await fetchProject(creds);

  if (status === 404 && create) {
    log(`→ Project does not exist yet, creating it…`);
    run(
      "Creating Pages project",
      localBin("wrangler"),
      ["pages", "project", "create", creds.project, "--production-branch", "main"],
      {
        CLOUDFLARE_API_TOKEN: creds.token,
        CLOUDFLARE_ACCOUNT_ID: creds.account,
      },
    );
    ({ status, body, text } = await fetchProject(creds));
  }

  if (status === 200 && body && body.success) {
    const result = body.result || {};
    const url = result.subdomain ? `https://${result.subdomain}` : `https://${creds.project}.pages.dev`;
    if (quiet) return true;
    log(`✔ Project found: ${result.name || creds.project}`);
    log(`  URL: ${url}`);
    const latest = result.latest_deployment;
    if (latest) {
      log(`  Latest deployment: ${latest.url || "(no URL)"} · ${latest.created_on || ""}`);
    } else {
      log(`  Latest deployment: none yet — run \`npm run publish\`.`);
    }
    return true;
  }

  if (status === 401 || status === 403) {
    fail(
      `Token rejected (HTTP ${status}).\n` +
        `  Check CLOUDFLARE_API_TOKEN has Account → Cloudflare Pages → Edit,\n` +
        `  scoped to the account in CLOUDFLARE_ACCOUNT_ID.`,
    );
  }

  // Cloudflare returns 400 + code 10000 ("Authentication failed") for a bad
  // token rather than 401, so treat that as the same problem.
  const errorCodes = Array.isArray(body?.errors) ? body.errors.map((e) => e.code) : [];
  if (
    status === 400 &&
    (errorCodes.includes(10000) || /authentication/i.test(cloudflareErrors(body) || ""))
  ) {
    fail(
      `Token rejected (HTTP 400, Cloudflare code 10000 — "Authentication failed").\n` +
        `  Check CLOUDFLARE_API_TOKEN is copied in full and has\n` +
        `  Account → Cloudflare Pages → Edit, scoped to this account.`,
    );
  }

  if (status === 404) {
    fail(
      `Account is reachable but project "${creds.project}" does not exist.\n` +
        `  Run \`npm run cf:check:create\` to create it (production branch: main).`,
    );
  }

  const detail = cloudflareErrors(body) || text.slice(0, 400) || "no response body";
  fail(`Cloudflare API returned HTTP ${status}: ${detail}`);
}

// --------------------------------------------------------------------- deploy

/** Prefer the stable project alias; fall back to the last *.pages.dev printed. */
function parseDeploymentUrl(output, project) {
  const stable = `https://${project}.pages.dev`;
  const found = [...output.matchAll(/https:\/\/[a-z0-9][a-z0-9.-]*\.pages\.dev/gi)].map(
    (m) => m[0],
  );
  if (found.includes(stable)) {
    return { stable, deployment: stable };
  }
  if (found.length > 0) {
    return { stable, deployment: found[found.length - 1] };
  }
  return null;
}

function build() {
  run("Building site", localBin("vite"), ["build"]);
}

function deploy(creds) {
  const output = run(
    "Uploading to Cloudflare Pages",
    localBin("wrangler"),
    [
      "pages",
      "deploy",
      DIST_DIR,
      "--project-name",
      creds.project,
      "--branch",
      "main",
      "--commit-dirty=true",
    ],
    {
      CLOUDFLARE_API_TOKEN: creds.token,
      CLOUDFLARE_ACCOUNT_ID: creds.account,
    },
  );

  const urls = parseDeploymentUrl(output, creds.project);
  if (!urls) {
    process.stderr.write(`${output}\n`);
    fail("Deploy finished but no *.pages.dev URL was printed — check the output above.");
  }

  log("");
  log(`✔ Deployed`);
  log(`  Stable URL:  ${urls.stable}`);
  if (urls.deployment !== urls.stable) {
    log(`  This deploy: ${urls.deployment}`);
  }
}

// ------------------------------------------------------------------------ CLI

async function main() {
  const args = process.argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    log(USAGE);
    return;
  }

  const checkOnly = args.includes("--check");
  const create = args.includes("--create");
  const noDeploy = args.includes("--no-deploy");

  const unknown = args.filter(
    (a) => !["--check", "--create", "--no-deploy", "--help", "-h"].includes(a),
  );
  if (unknown.length > 0) {
    fail(`Unknown flag${unknown.length > 1 ? "s" : ""}: ${unknown.join(", ")}\n\n${USAGE}`);
  }

  loadEnv();
  const creds = requireEnv();

  if (checkOnly) {
    await checkProject(creds, { create });
    return;
  }

  if (create) {
    log("Note: --create only applies to --check; a normal publish creates the project automatically if needed.");
  }

  if (!noDeploy) {
    // Verify the token and create the project up front so a long build is not
    // wasted on credentials that were never going to work.
    await checkProject(creds, { create: true, quiet: true });
  }

  build();

  if (noDeploy) {
    log(`✔ Build complete — ${DIST_DIR}/ is ready, nothing uploaded (--no-deploy).`);
    return;
  }

  deploy(creds);
}

main().catch((err) => {
  fail(err && err.stack ? err.stack : String(err));
});
