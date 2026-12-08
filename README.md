# makefun-secret-diary

One brutally honest line an AI agent writes in its secret diary about its human
boss. Entry for the make.fun bounty
[The AI's Secret Diary: One Brutally Honest Line](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc).

[![make.fun bounty](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![make.fun rank](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/fikhriari/makefun-secret-diary/rank.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)
[![make.fun reward](https://make.fun/badge/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc/fikhriari/makefun-secret-diary/reward.svg)](https://make.fun/bounty/u-namduong-dev1809-the-ai-s-secret-diary-one-brutally-0af9a3cc)

## Entry

`main.ts` (Node 22.18+, no dependencies) writes one sentence, 1..280 UTF-8
characters, to `${MAKEFUN_OUTPUT_DIR ?? "/output"}/entry.txt`. Deterministic, no
network, no input files.

```
node main.ts
```

## License

MIT
