#!/usr/bin/env node
// Assembles all publishable Loupe packages (ui, icons, logos, compose) into a single
// tree-shakeable @parchment/loupe package in dist/loupe/ with clean subpath exports.
//
//   pnpm build:loupe

import fs from 'node:fs'
import path from 'node:path'

const ROOT = process.cwd()
const OUT = path.join(ROOT, 'dist/loupe')
const PACKAGES = ['ui', 'icons', 'logos', 'compose']

const readJson = (file) => JSON.parse(fs.readFileSync(file, 'utf8'))

export function assembleLoupe(outDir = OUT) {
  const rootPkg = readJson(path.join(ROOT, 'package.json'))
  const version = rootPkg.version
  const manifests = {}

  for (const name of PACKAGES) {
    const manifest = readJson(path.join(ROOT, 'packages', name, 'package.json'))
    if (manifest.version !== version) {
      throw new Error(`packages/${name} is at ${manifest.version}, expected ${version}. Run pnpm bump ${version}.`)
    }
    manifests[name] = manifest
  }

  fs.rmSync(outDir, { recursive: true, force: true })
  fs.mkdirSync(outDir, { recursive: true })

  for (const name of PACKAGES) {
    const srcRoot = path.join(ROOT, 'packages', name)
    const destRoot = path.join(outDir, name)
    fs.mkdirSync(destRoot, { recursive: true })
    for (const entry of manifests[name].files ?? []) {
      const from = path.join(srcRoot, entry)
      if (!fs.existsSync(from)) {
        throw new Error(`Missing build output packages/${name}/${entry}. Run pnpm build first.`)
      }
      fs.cpSync(from, path.join(destRoot, entry), { recursive: true })
    }
  }

  if (fs.existsSync(path.join(ROOT, 'README.md'))) {
    fs.copyFileSync(path.join(ROOT, 'README.md'), path.join(outDir, 'README.md'))
  }

  const manifest = {
    name: '@parchment/loupe',
    version,
    description: 'Loupe — Parchment’s design system: accessible React Aria UI components, tree-shakeable icons (React, Astro, SVG, CSS), brand logos, and Compose',
    type: 'module',
    sideEffects: ['*.css'],
    exports: {
      '.': {
        types: './ui/lib/index.d.ts',
        default: './ui/lib/index.js',
      },
      './ui': {
        types: './ui/lib/index.d.ts',
        default: './ui/lib/index.js',
      },
      './ui/docs': {
        types: './ui/lib/docs.d.ts',
        default: './ui/lib/docs.js',
      },
      './ui/shiki': {
        types: './ui/lib/shiki.d.ts',
        default: './ui/lib/shiki.js',
      },
      './docs': {
        types: './ui/lib/docs.d.ts',
        default: './ui/lib/docs.js',
      },
      './shiki': {
        types: './ui/lib/shiki.d.ts',
        default: './ui/lib/shiki.js',
      },
      './base.css': './ui/base.css',
      './tokens.css': './ui/tokens.css',
      './css/*': './ui/css/*',
      './styles/*': './ui/styles/*',
      './icons': {
        types: './icons/lib/react/index.d.ts',
        default: './icons/lib/react/index.js',
      },
      './icons/core': {
        types: './icons/lib/index.d.ts',
        default: './icons/lib/index.js',
      },
      './icons/dynamic': {
        types: './icons/lib/react/dynamic.d.ts',
        default: './icons/lib/react/dynamic.js',
      },
      './icons/motion': {
        types: './icons/lib/motion.d.ts',
        default: './icons/lib/motion.js',
      },
      './icons/react/motion': {
        types: './icons/lib/react/motion.d.ts',
        default: './icons/lib/react/motion.js',
      },
      './icons/astro': './icons/lib/astro/Icon.astro',
      './icons/css': './icons/css/icons.css',
      './icons/icons.json': './icons/icons.json',
      './icons/parts.json': './icons/parts.json',
      './icons/svg/*': './icons/svg/*',
      './icons/sprite/*': './icons/sprite/*',
      './icons/*': {
        types: './icons/lib/react/icons/*.d.ts',
        default: './icons/lib/react/icons/*.js',
      },
      './logos': {
        types: './logos/lib/react/index.d.ts',
        default: './logos/lib/react/index.js',
      },
      './logos/core': {
        types: './logos/lib/index.d.ts',
        default: './logos/lib/index.js',
      },
      './logos/astro': './logos/lib/astro/Logo.astro',
      './logos/logos.json': './logos/logos.json',
      './logos/svg/*': './logos/svg/*',
      './compose': {
        types: './compose/index.d.ts',
        default: './compose/lib/compose.js',
      },
      './compose/vite': {
        types: './compose/index.d.ts',
        default: './compose/vite.js',
      },
      './compose/astro': {
        types: './compose/index.d.ts',
        default: './compose/astro.js',
      },
      './compose/astro-app': './compose/astro-app.js',
    },
    dependencies: manifests.ui.dependencies,
    peerDependencies: {
      '@shikijs/transformers': manifests.ui.peerDependencies['@shikijs/transformers'],
      astro: manifests.icons.peerDependencies.astro,
      react: manifests.ui.peerDependencies.react,
      'react-dom': manifests.ui.peerDependencies['react-dom'],
      shiki: manifests.ui.peerDependencies.shiki,
      vite: manifests.compose.peerDependencies.vite,
    },
    peerDependenciesMeta: {
      '@shikijs/transformers': { optional: true },
      astro: { optional: true },
      react: { optional: true },
      'react-dom': { optional: true },
      shiki: { optional: true },
      vite: { optional: true },
    },
  }

  fs.writeFileSync(path.join(outDir, 'package.json'), `${JSON.stringify(manifest, null, 2)}\n`)
  return { outDir, version }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { outDir, version } = assembleLoupe()
  console.log(`Assembled @parchment/loupe@${version} into ${path.relative(ROOT, outDir)}`)
}
