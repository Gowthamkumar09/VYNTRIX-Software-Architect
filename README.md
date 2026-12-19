# VYNTRIX-Software-Architect

[![VYNTRIX Ecosystem](https://img.shields.io/badge/VYNTRIX-Autonomous%20Agent-22D3EE)](https://github.com/Gowthamkumar09/VYNTRIX)
[![CI](https://github.com/Gowthamkumar09/VYNTRIX-Software-Architect/actions/workflows/ci.yml/badge.svg)](https://github.com/Gowthamkumar09/VYNTRIX-Software-Architect/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)

> **Developed and maintained by VYNTRIX AI.**  
> Part of the [VYNTRIX Autonomous Engineering Ecosystem](https://github.com/Gowthamkumar09/VYNTRIX).

## Overview

Analyzes repository module graphs, enforces clean layer boundaries, and generates component architecture blueprints.

## Capabilities

- Scans ES module imports across a target directory to detect circular dependencies
- Evaluates layer separation and file modularity metrics
- Generates structured API & component boundary blueprints

## Architecture

```text
VYNTRIX-Software-Architect/
├── src/
│   ├── agent.mjs          # Core autonomous agent implementation
│   └── cli.mjs            # CLI execution runner
├── test/
│   └── agent.test.mjs     # Automated verification suite (node:test)
├── .github/workflows/ci.yml
├── .env.example
└── package.json
```

## Installation

```bash
git clone https://github.com/Gowthamkumar09/VYNTRIX-Software-Architect.git
cd VYNTRIX-Software-Architect
cp .env.example .env
npm test
```

## Usage Example

```javascript
import { runAgent } from './src/agent.mjs';
console.log(await runAgent({ targetDir: '.' }));
```

CLI execution:

```bash
node src/cli.mjs '{}'
```

## Technologies

- Node.js 24
- ESM
- node:fs
- node:path
- node:test

## License

MIT License — Developed and maintained by VYNTRIX AI.
