#!/usr/bin/env node
import { runAgent } from './agent.mjs';
const input = process.argv[2] ? JSON.parse(process.argv[2]) : {};
runAgent(input).then((res) => console.log(JSON.stringify(res, null, 2))).catch((err) => { console.error(err); process.exit(1); });
