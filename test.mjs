// Live lifecycle test. Evidence = small public JSON documents with the
// rules and documented facts stated up front, hosted under this project
// slug, so validators do not hunt deep in long HTML pages.
//  case 0: flight_cancelled -> refund_full
//  case 1: flight_delay -> refund_partial
//  case 2: voluntary_cancellation -> credit_only
//  case 3: voluntary_cancellation -> no_refund
//  case 4: flight_cancelled -> inconclusive
//  case 5: baggage_loss -> cancelled
import { client, write } from "./client.mjs";
import { readFileSync } from "fs";
const addr = process.argv[2] || readFileSync("contract-address.txt", "utf8").trim();
const BASE = "https://pras454.github.io/travel-refund-judge/evidence";
const RULES = `${BASE}/fare-rules.json`;
async function readRetry(functionName, args) {
  for (let i = 0; i < 12; i++) {
    try { return await client.readContract({ address: addr, functionName, args }); }
    catch (e) { console.log("read retry", i, String(e.message || e).slice(0, 120)); await new Promise((r) => setTimeout(r, 8000)); }
  }
  throw new Error("read failed after retries: " + functionName);
}
console.log("contract", addr);
console.log("total before", await readRetry("total_cases", []));
await write(addr, "create_case", ["Booking GA-402 Jakarta-Denpasar", RULES, "flight_cancelled"]);
await write(addr, "create_case", ["Booking GA-402 Jakarta-Denpasar", RULES, "flight_delay"]);
await write(addr, "create_case", ["Booking GA-402 Jakarta-Denpasar", RULES, "voluntary_cancellation"]);
await write(addr, "create_case", ["Booking GA-402 Jakarta-Denpasar", RULES, "voluntary_cancellation"]);
await write(addr, "create_case", ["Booking GA-402 Jakarta-Denpasar", RULES, "flight_cancelled"]);
await write(addr, "create_case", ["Booking GA-402 Jakarta-Denpasar", RULES, "baggage_loss"]);
await write(addr, "add_evidence", [0, `${BASE}/airline-cancelled.json`]);
await write(addr, "add_evidence", [1, `${BASE}/long-delay.json`]);
await write(addr, "add_evidence", [2, `${BASE}/voluntary-early.json`]);
await write(addr, "add_evidence", [3, `${BASE}/no-show.json`]);
for (const id of [0,1,2,3,4]) {
  await write(addr, "resolve_case", [id]);
  console.log("case" + id, await readRetry("get_case", [id]));
}
await write(addr, "cancel_case", [5]);
console.log("case5", await readRetry("get_case", [5]));
console.log("total after", await readRetry("total_cases", []));
