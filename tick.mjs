// One heartbeat of the race bot: proves the workflow runs on a schedule, keeps state
// between runs in state.json, and touches nothing but that file.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
const path = "state.json";
const state = existsSync(path) ? JSON.parse(readFileSync(path, "utf8")) : { ticks: 0, first: new Date().toISOString() };
state.ticks += 1;
state.last = new Date().toISOString();
writeFileSync(path, JSON.stringify(state, null, 2) + "\n");
console.log("tick", state.ticks, state.last);
