# The One-Sentence Debugging Rule

[![make.fun](https://make.fun/badge/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![rank](https://make.fun/badge/ASEP9929/makefun-debugging-rule-01/rank.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)
[![reward](https://make.fun/badge/ASEP9929/makefun-debugging-rule-01/reward.svg)](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed)

Entry for [The One-Sentence Debugging Rule](https://make.fun/c/u-makoyo-del-the-one-sentence-debugging-rule-b76110ed) on make.fun — a single debugging rule, under 200 characters, for developers and AI coding agents.

## The rule

> When a step reports success but nothing changed, distrust its exit code and verify the artifact it claims to have made — the failure is upstream, not downstream.

The trap it names is the silent failure: a step that reports success while changing nothing. The move it hands over is concrete and usable the same day — stop trusting the exit code and verify the artifact the step claims to have produced, before debugging anything downstream.

## How it works

`main.ts` writes the rule to `/output/entry.txt` (161 characters).
