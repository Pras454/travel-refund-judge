# GenLayer Portal — Builder / Intelligent Contract: TravelRefundJudge (slot minggu depan, reset Senin 21 Dec 2026 06:59 WIB)

Paket siap salin. IC slot #2 minggu depan (slot #1 = RentalDepositJudge, builder4). Jangan submit sebelum slot reset / bila sudah tersubmit; cek My submissions dulu (anti-duplikat). 0-500 PTS, poin bukan tunai, penerimaan tidak terjamin. Form IC terbukti mewajibkan evidence explorer + studio/github root unik (pelajaran PriceGuard/AllergenMenuJudge/MilestoneDesk: URL evidence duplikat ditolak).

## LANGKAH PARENT SEBELUM SUBMIT (repo unik)
1. Buat repo GitHub BARU via browser: `Pras454/travel-refund-judge` (publik, kosong, tanpa README awal).
2. Jalankan `cd ~/workspace/genlayer/builder5 && python3 push-to-github.py` (push ke ROOT repo baru itu).
3. Verifikasi https://github.com/Pras454/travel-refund-judge HTTP 200 dan berisi contracts/travel_refund_judge.py.
JANGAN pakai root/subfolder Pras454.github.io sebagai evidence (duplikat ditolak); subfolder itu hanya hosting evidence JSON untuk uji live.

## Title (salin persis)
TravelRefundJudge — on-chain travel-refund dispute verdict Intelligent Contract

## Category
Builder / Intelligent Contract

## Description (984/1000 karakter, dihitung programatis, salin persis)
```
TravelRefundJudge is a GenLayer Intelligent Contract recording on-chain travel-refund verdicts. Anyone opens a case: booking label, a public https fare-rules page, and one dispute type (flight_cancelled, flight_delay, voluntary_cancellation, hotel_cancellation, baggage_loss); a disruption report may be attached once while open. Resolving makes validators fetch the page(s), apply the rules to documented facts with an LLM under consensus, and record refund_full / refund_partial / credit_only / no_refund / inconclusive on-chain; the creator can cancel instead. Lifecycle: open -> evidence_added -> resolved | cancelled, resolves at most once. Studionet (61999) 0x0e9def805a93ABcf01b814691fAe80d4045Cd342, verified live: airline-cancelled refund_full, 4h30 delay refund_partial, voluntary cancellation 10 days out credit_only, no-show no_refund, rules-only inconclusive, creator cancel. Repo has contract, JSON evidence, deploy and test scripts with output. AI assistance disclosed.
```

## Evidence (tambahkan SEMUA, tiap URL unik)
1. GitHub Repository (root repo baru):
```
https://github.com/Pras454/travel-refund-judge
```
2. GenLayer Explorer contract:
```
https://explorer-studio.genlayer.com/address/0x0e9def805a93ABcf01b814691fAe80d4045Cd342
```
3. Studio contract:
```
https://studio.genlayer.com/?import-contract=0x0e9def805a93ABcf01b814691fAe80d4045Cd342
```

## Contract address (baris sendiri)
0x0e9def805a93ABcf01b814691fAe80d4045Cd342

## Detail pendukung (bila form minta contract / tx)
Contract (Studionet 61999): 0x0e9def805a93ABcf01b814691fAe80d4045Cd342
Deploy tx: 0x83abb7d9701a43619d7dc374bad7a7bb4a3db9a069423761cd052f6ca0f849ef
Resolve refund_full tx: 0x041b10bb56a07efe4a3927e493ac0d76f3bbfce9941875e8bd449349cc252220
Resolve refund_partial tx: 0x4568034d7bed95fad31508ceefb0dc720271d4134bad69e2607b1b9bf19c886b
Resolve credit_only tx: 0x5994f67e403cab3d2cb73bb7c2f627fed382b988b62d9c4c2b1705a01637619e
Resolve no_refund tx: 0x29621617608de61e065175a9b178f44c45d6e9b296259d5db0216b2f6ae91d4e
Resolve inconclusive tx: 0x7eb72bb6d7413549280340e489006cbb79eaefb944c79340feb7d2cb03a013e1
Cancel tx: 0xea27face9ba03e34983af7b3602afeecfbfe200c6684528b81f75fe3d9c4787d
Agent wallet: 0x7938801e593FFfab846179728591fcaaAE546fc6

Kejujuran karya: kontrak baru domain sengketa refund perjalanan, beda dari DeliveryProof/PriceGuard/AllergenMenu/RentalDeposit/WarrantyClaim/MilestoneDispute. Bukti uji dokumen JSON contoh di repo sendiri (evidence/), dinyatakan di README; pemakaian nyata rules/report dihosting platform travel. AI assistance disclosed di Description.
