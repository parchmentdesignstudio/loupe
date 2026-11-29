#!/usr/bin/env node
// Publishes Loupe to GitHub release branches so any site can install with
// "github:parchmentdesignstudio/loupe#release" (the single @parchment/loupe package)
// or individual legacy branches ("#ui", "#icons", "#logos", "#compose").
//
//   pnpm release             — runs gates, builds, and publishes @parchment/loupe to #release
//   pnpm release --all       — publishes #release AND every individual package branch
//   pnpm release icons       — publishes just the #icons branch
//   pnpm release --dry-run   — runs gates, builds, and assembles without pushing

import { execSync } from 'node:child_process'
import fs from 'node:fs'
import { assembleLoupe } from './assemble-loupe.mjs'

const PACKAGES = ['ui', 'icons', 'logos', 'compose']
const args = process.argv.slice(2)
const isDryRun = args.includes('--dry-run')
const isAll = args.includes('--all')
const target = args.find((arg) => !arg.startsWith('--'))

if (target && !fs.existsSync(`packages/${target}/package.json`)) {
  console.error('Usage: pnpm release [package|--all] [--dry-run], eg. pnpm release or pnpm release icons')
  process.exit(1)
}

const run = (cmd) => execSync(cmd, { stdio: 'inherit' })
const read = (cmd) => execSync(cmd, { encoding: 'utf8' }).trim()
const versionOf = (file) => JSON.parse(fs.readFileSync(file, 'utf8')).version
const loupe = versionOf('package.json')

const checkVersion = (name) => {
  if (versionOf(`packages/${name}/package.json`) !== loupe) {
    console.error(`packages/${name} isn't at Loupe's version, ${loupe}. Run pnpm bump ${loupe}, or pnpm bump to a new one.`)
    process.exit(1)
  }
}

function pushBranch(branch, commit, tag) {
  run(`git branch -f ${branch} ${commit}`)
  run(`git push origin ${branch} --force`)
  if (!read(`git tag -l ${tag}`)) {
    run(`git tag ${tag} ${branch}`)
    run(`git push origin ${tag}`)
  }
  console.log(`Released ${tag} to the ${branch} branch`)
}

function releaseSinglePackage(name) {
  if (read(`git status --porcelain packages/${name}`)) {
    console.error(`packages/${name} has uncommitted changes after building. Commit them first.`)
    process.exit(1)
  }
  if (isDryRun) {
    console.log(`[dry-run] Would split and push packages/${name} -> branch ${name} (${name}@${loupe})`)
    return
  }
  // The branch drops devDependencies, some of which are workspace:*, which npm won't install from a git branch
  const split = read(`git subtree split --prefix packages/${name}`)
  const manifest = JSON.parse(read(`git show ${split}:package.json`))
  let commit = split
  if (manifest.devDependencies) {
    delete manifest.devDependencies
    const blob = execSync('git hash-object -w --stdin', { input: `${JSON.stringify(manifest, null, 2)}\n`, encoding: 'utf8' }).trim()
    const index = { ...process.env, GIT_INDEX_FILE: read(`git rev-parse --git-path release-${name}.index`) }
    execSync(`git read-tree ${split}`, { env: index })
    execSync(`git update-index --cacheinfo 100644,${blob},package.json`, { env: index })
    const tree = execSync('git write-tree', { env: index, encoding: 'utf8' }).trim()
    fs.rmSync(index.GIT_INDEX_FILE, { force: true })
    commit = execSync(`git commit-tree ${tree} -p ${split} -m "Release ${name}@${loupe} without its devDependencies"`, { encoding: 'utf8' }).trim()
  }
  pushBranch(name, commit, `${name}@${loupe}`)
}

function releaseUnified() {
  const { outDir } = assembleLoupe()
  if (isDryRun) {
    console.log(`[dry-run] Assembled @parchment/loupe@${loupe} in ${outDir} (would push to branch release, tag v${loupe})`)
    return
  }
  const indexFile = read('git rev-parse --git-path release-loupe.index')
  fs.rmSync(indexFile, { force: true })
  const env = { ...process.env, GIT_INDEX_FILE: indexFile }
  execSync(`git --work-tree="${outDir}" add -A`, { env })
  const tree = execSync('git write-tree', { env, encoding: 'utf8' }).trim()
  fs.rmSync(indexFile, { force: true })
  const parent = read('git rev-parse --verify --quiet refs/heads/release || true')
  const parentArgs = parent ? `-p ${parent}` : ''
  const commit = execSync(`git commit-tree ${tree} ${parentArgs} -m "Release @parchment/loupe@${loupe}"`, { encoding: 'utf8' }).trim()
  pushBranch('release', commit, `v${loupe}`)
}

// Version alignment
const packagesToCheck = target ? [target] : PACKAGES
for (const pkg of packagesToCheck) checkVersion(pkg)

// Quality gates run once before publishing
run('pnpm lint')
if (target) {
  run(`pnpm --filter ./packages/${target} run --if-present check`)
  run('pnpm test')
  run(`pnpm --filter ./packages/${target} run --if-present build`)
  releaseSinglePackage(target)
} else {
  run('pnpm --filter @parchment/ui check')
  run('pnpm test')
  run('pnpm build')
  releaseUnified()
  if (isAll) {
    for (const pkg of PACKAGES) releaseSinglePackage(pkg)
  }
}
