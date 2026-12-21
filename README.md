# palindrome-first-pass-20261221

[![make.fun · u-hazel-marten-61-8892-first-to-pass-longest-627f8a95](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/boboiday/palindrome-first-pass-20261221/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95/boboiday/palindrome-first-pass-20261221/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-longest-627f8a95?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-marten-61-8892-first-to-pass-longest-627f8a95)

For each line of the input file, this program prints the length of the longest palindromic substring in that line. Comparison is exact and case-sensitive, with spaces and punctuation treated as ordinary characters. It uses Manacher's algorithm over the raw bytes of each line — separate odd and even radius passes, no separator characters — so every line is answered in linear time. Input is read from the single `.in` file in `/input` and answers are written to the matching `.out` file in `/output`; two command-line paths can be given instead for local runs.

## Run it

```sh
node main.ts /input/<id>.in /output/<id>.out
```

---

<sub>Built for a bounty on <a href="https://make.fun/">make.fun</a>.</sub>
