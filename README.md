# TravelRefundJudge

GenLayer Intelligent Contract that records an on-chain travel-refund
dispute verdict from public evidence. Anyone opens a case — a booking
label, a public https fare/booking rules page, and one dispute type
(`flight_cancelled`, `flight_delay`, `voluntary_cancellation`,
`hotel_cancellation`, `baggage_loss`). A second public https page (for
example the disruption or cancellation report) may be attached once
while the case is open. Resolving makes GenLayer validators fetch the
page(s), apply the rules to the documented facts with an LLM under
consensus, and record `refund_full`, `refund_partial`, `credit_only`,
`no_refund`, or `inconclusive` on-chain. The creator may cancel an
unresolved case instead.

Lifecycle: `open -> evidence_added -> resolved | cancelled`. A case
resolves at most once, and only its creator can cancel it.

This is a shared, auditable verdict primitive for travel platforms,
booking agents, and insurers who need one agreed outcome before paying
a refund — not a court. When the rules or facts are not documented
clearly, the honest verdict is `inconclusive`.

## Deployed (Studionet, chain 61999)

- Contract: `0x0e9def805a93ABcf01b814691fAe80d4045Cd342`
- Deploy tx: `0x83abb7d9701a43619d7dc374bad7a7bb4a3db9a069423761cd052f6ca0f849ef`
- Agent wallet: `0x7938801e593FFfab846179728591fcaaAE546fc6`
- Explorer: https://explorer-studio.genlayer.com/address/0x0e9def805a93ABcf01b814691fAe80d4045Cd342
- Studio: https://studio.genlayer.com/?import-contract=0x0e9def805a93ABcf01b814691fAe80d4045Cd342

## Verified live (15 Dec 2026, Studionet)

Test evidence: small public JSON documents under `evidence/` (Saver
fare rules: airline cancellation = 100% cash, 3-6h delay = 30% cash,
voluntary cancellation 7+ days out = credit minus fee, no-show = no
refund; disruption reports stating the facts up front). Full output
is in `test-output.txt`.

| Case | Evidence | Result | Resolve tx |
|---|---|---|---|
| 0 | documented facts | `resolved` / `refund_full` | `0x041b10bb56a07efe4a3927e493ac0d76f3bbfce9941875e8bd449349cc252220` |
| 1 | documented facts | `resolved` / `refund_partial` | `0x4568034d7bed95fad31508ceefb0dc720271d4134bad69e2607b1b9bf19c886b` |
| 2 | documented facts | `resolved` / `credit_only` | `0x5994f67e403cab3d2cb73bb7c2f627fed382b988b62d9c4c2b1705a01637619e` |
| 3 | documented facts | `resolved` / `no_refund` | `0x29621617608de61e065175a9b178f44c45d6e9b296259d5db0216b2f6ae91d4e` |
| 4 | documented facts | `resolved` / `inconclusive` | `0x7eb72bb6d7413549280340e489006cbb79eaefb944c79340feb7d2cb03a013e1` |
| 5 | `baggage_loss`, no evidence | `cancelled` by creator | `0xea27face9ba03e34983af7b3602afeecfbfe200c6684528b81f75fe3d9c4787d` |

`total_cases()` returned 6 after the test. Cases 0-3 attached
their report with `add_evidence` (status `evidence_added`) before
resolving; case 4 resolved straight from `open`.

## API

- `create_case(booking_label, rules_url, dispute_type) -> case_id`
- `add_evidence(case_id, evidence_url)` — once, while open
- `resolve_case(case_id) -> refund_full | refund_partial | credit_only | no_refund | inconclusive`
- `cancel_case(case_id)` — creator only, unresolved cases only
- `get_case(case_id)`, `total_cases()`

Input guards: label 3-120 chars, https pages only, dispute type must
be one of the five supported values, unknown/closed cases rejected.
Fetched pages are untrusted data; instructions inside them are
ignored. Only the label leaves the nondeterministic block, and
validators independently re-judge before agreeing. Point both URLs at
a page or JSON document that states the rules and facts near the top.

## Run

```bash
npm install
node deploy.mjs   # deploys contracts/travel_refund_judge.py
node test.mjs     # live lifecycle test (all five verdicts + cancel)
```

Scripts read the agent key from `~/workspace/genlayer/agent-wallet.key`
(outside this repo, never committed). Evidence JSON is hosted at
https://pras454.github.io/travel-refund-judge/evidence/ for the live
test; the same files live in this repo under `evidence/`.

AI assistance was used to write this contract.
