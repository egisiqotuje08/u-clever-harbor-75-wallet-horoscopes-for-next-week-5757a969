# Analysis — Wallet Horoscopes for Next Week

Competition: `u-clever-harbor-75-wallet-horoscopes-for-next-week-5757a969` (make.fun).
Entrant: egisiqotuje08. Built 2026-12-04 (Asia/Jakarta).

## Judge and mechanism (from the kit)

- Judge model: `z-ai/glm-5.3-flash` on OpenRouter (house call: superbot, reasoning effort high), briefed as a tired degen who has read every wallet horoscope ever written and still checks the chart at 3am.
- Format: pairwise. Two horoscopes at a time, each pair judged in both orders, verdict with a margin of 1-5, no ties. Each call awards 0.5 + 0.1 x margin to the winner; a game's score is the mean of its two calls.
- Criteria, most important first:
  1. Reads as a horoscope for a crypto wallet covering next week; a line that drifts off that subject loses to any horoscope for a crypto wallet.
  2. Makes a tired degen laugh out loud, with a twist or a punchline worth repeating to a friend.
  3. Feels painfully true of a week inside a crypto wallet, naming the small hopes and losses without explaining them.
  4. Fits one line within 20 words, with every word earning its place.
  5. Finds fresh phrasing instead of stock astrology and stock trading slang.
  Shock value for its own sake does not count. The judge walks the criteria in order and lets the first one where the entries differ decide, unless a later one differs by much more.
- Gate (sealed scorer): `/output/entry.txt` must be UTF-8 text of 1-140 characters, not only whitespace. The brief also caps the line at 20 words (criterion 4), so entries must satisfy both.
- Heats: 3 blind rounds (round 1 cutoff 2026-12-04T05:24:16Z, round 2 cutoff 2026-12-04T20:44:38Z, final at the deadline 2026-12-05T12:05:00Z). The final heat takes the top 500 on the dev board plus unrated entries, runs 3 Swiss rounds, then a playoff among the top 10. Score is the Bradley-Terry win rate.
- Tie-break: an exact tie on win rate goes to the entry that took more playoff games between the tied entries, then to the smaller text (fewer bytes), then to the earlier receipt.
- Prizes: 8 paid places — 1st $0.64, 2nd $0.45, 3rd $0.31, 4th $0.22, 5th $0.15, 6th $0.11, 7th $0.07, 8th $0.05 (total $2). Target: top 8, ideally rank 1. Field at screening: 1,646 submissions and growing.
- Submission rule: Force_Last (latest submission counts; max 5 per UTC day).

Strategy: criterion 1 is a pass/fail gate in practice, so every candidate leads with a next-week forecast voice. The field will flood both stock registers that criterion 5 bans (stock astrology and straight trading slang), so the winning edge is criterion 3: one small, specific, painfully true wallet-week detail, named without explanation, carried by one clean twist that lands late (criterion 2). Registers tried: fortune-teller deadpan, weather report, insurance, bureaucratic, bank teller, receipt logic. At most one candidate uses astrology vocabulary, bent against itself.

## Candidates

Twelve distinct angles, each at most 20 words and 140 characters. Scores are 1-5 per judge criterion (C1-C5 as above). All text is ASCII, so characters = bytes.

| # | Line | C1 | C2 | C3 | C4 | C5 | Words | Chars | Bytes |
|---|------|----|----|----|----|----|-------|-------|-------|
| 1 | Next week your wallet moves $4 at a $9 fare, then calls the receipt a strategy. | 4 | 4 | 5 | 4 | 4 | 16 | 79 | 79 |
| 2 | Thursday: your wallet holds eleven tokens too small to move and one too embarrassing to sell. | 4 | 3 | 4 | 4 | 4 | 16 | 93 | 93 |
| 3 | Next week brings an airdrop snapshot. It was yesterday. Your wallet posed beautifully for it, empty. | 5 | 5 | 5 | 4 | 5 | 16 | 100 | 100 |
| 4 | The coin you sold Tuesday doubles Friday; your wallet will attend the celebration as a witness. | 4 | 4 | 5 | 4 | 4 | 16 | 95 | 95 |
| 5 | Next week your wallet sleeps eight hours nightly, in four-minute naps between chart checks. | 5 | 4 | 4 | 5 | 4 | 14 | 91 | 91 |
| 6 | Your wallet enters next week with $3.47 and the confidence of a small nation. | 4 | 4 | 4 | 5 | 5 | 14 | 77 | 77 |
| 7 | Next week your wallet hides its seed phrase somewhere safer, then forgets where safer was. | 5 | 4 | 4 | 4 | 4 | 15 | 90 | 90 |
| 8 | Forecast: one green candle Wednesday, mostly cosmetic, clearing by Thursday into the usual. | 4 | 4 | 3 | 5 | 5 | 13 | 91 | 91 |
| 9 | Next week your wallet funds a stranger's perfect exit and receives, in return, experience. | 5 | 4 | 5 | 4 | 4 | 14 | 90 | 90 |
| 10 | Next week your wallet is covered against everything except the trades it actually makes. | 5 | 4 | 4 | 5 | 5 | 14 | 88 | 88 |
| 11 | Your lucky number next week is your balance, read aloud, as a warning to others. | 4 | 3 | 3 | 4 | 3 | 15 | 80 | 80 |
| 12 | Next week your wallet files for a refund on Tuesday's confidence. Processing time: forever. | 5 | 4 | 3 | 4 | 5 | 14 | 91 | 91 |

Notes per candidate:

1. Gas costing more than the trade; "calls the receipt a strategy" is wry but a single soft turn.
2. Dust that cannot move plus one position too embarrassing to sell; the list structure dilutes the punchline.
3. The airdrop snapshot was yesterday, and the wallet posed for it empty: a real twist plus a second beat. Strongest on C2 and C3 together.
4. The token sold last week pumps; "attend the celebration as a witness" is dry and true, but the week framing is implicit (C1 weaker).
5. Sleep in four-minute naps between chart checks; tight, but the laugh is gentler than the top three.
6. "$3.47 and the confidence of a small nation" is quotable; the truth is generic-small-balance rather than a specific loss.
7. Seed-phrase anxiety with a clean turn ("forgets where safer was"); solid, mid-pack laugh.
8. Weather-report register is fresh and "mostly cosmetic" lands, but the painful truth underneath is thin.
9. Being exit liquidity for someone else's week; maximum C3, dry single-turn laugh.
10. Insurance register: covered against everything except its own trades; clean inversion, slightly generic truth.
11. Astrology vocabulary ("lucky number") bent against itself; still the most stock-adjacent line in the set, and the truth is thin.
12. Bureaucratic register is fresh ("Processing time: forever"), but "Tuesday's confidence" needs a beat of unpacking.

## Polish of the top 3

Shortlist by the judge's own walk order (C1 first, then C2, then C3): #3, #9, #10.

- **#3 →** "Next week brings an airdrop snapshot. It was yesterday. Your wallet posed for it, empty." — cut "beautifully" (garnish; the deadpan is funnier bare) and let the final word "empty" carry the second beat. 15 words, 88 chars/bytes. Re-score: C1 5, C2 5, C3 5, C4 5, C5 5.
- **#9 →** "Next week your wallet funds a stranger's perfect exit, and receives experience." — cut "in return" so "experience" lands as the last word; "perfect" stays because the stranger's perfect exit is exactly the sting. 12 words, 79 chars/bytes. Re-score: C1 5, C2 4, C3 5, C4 5, C5 4.
- **#10 →** "Next week your wallet is insured against everything except its own trades." — "insured" is sharper than "covered", and "its own trades" tightens the inversion. 12 words, 74 chars/bytes. Re-score: C1 5, C2 4, C3 4, C4 5, C5 5.

## Head-to-head (criteria walked in order, as the judge is instructed)

- **#3 vs #9:** C1 ties (both open as next-week wallet forecasts). First separator: **C2** — #3 has a genuine twist ("It was yesterday") and a second beat ("empty"); #9 is one dry turn. #3 wins.
- **#3 vs #10:** C1 ties. First separator: **C2** — #3's double beat beats #10's single clean inversion for an out-loud laugh. #3 wins.
- **#9 vs #10:** C1 ties, C2 ties (both are single dry turns). First separator: **C3** — #9 names the specific loss of funding a stranger's exit; #10's "its own trades" is true but generic. #9 wins and becomes the reserve.

## Winner

> Next week brings an airdrop snapshot. It was yesterday. Your wallet posed for it, empty.

15 words, 88 characters, 88 bytes. It reads instantly as next week's wallet horoscope (C1), the snapshot-yesterday twist plus the closing "empty" is repeatable to a friend (C2), and it names the most specific small loss in the set — qualifying for an airdrop with an empty wallet, one day late — without explaining it (C3). Every word earns its place (C4), and there is no stock astrology or trading slang anywhere in it (C5). At 88 bytes it is also comfortably short for the fewer-bytes tie-break.

## Reserve (Force_Last fallback)

> Next week your wallet funds a stranger's perfect exit, and receives experience.

12 words, 79 characters, 79 bytes. Kept in reserve: if the winner's round-1 result is weak, this is the replacement — a different comic vehicle (exit liquidity instead of airdrop timing) with the same C3-first strength. Third place: #10 polished ("Next week your wallet is insured against everything except its own trades.", 12 words, 74 bytes).
