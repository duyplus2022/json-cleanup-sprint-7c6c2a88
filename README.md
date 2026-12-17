# JSON Cleanup Sprint (`u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88`)

[![Competition](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/duyplus2022/json-cleanup-sprint-7c6c2a88/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)
[![Reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/duyplus2022/json-cleanup-sprint-7c6c2a88/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88)

Solution repository (`duyplus2022/json-cleanup-sprint-7c6c2a88`) for the Make.fun **JSON Cleanup Sprint: One Program, Perfect Output** competition (`program/v1` harness).

## Overview

`main.ts` emits a standalone Node.js 22 JavaScript program to `/output/entry.txt` (or `process.env.OUTPUT_PATH` when overridden for local testing).

The emitted program:
- Reads a JSON array of objects from `stdin` by buffering `Buffer` chunks via `for await (const chunk of process.stdin)` and decoding UTF-8 once with `Buffer.concat(chunks).toString("utf8")`.
- Performs a single $O(n)$ deduplication pass using a `Map` keyed by `record.id`, keeping the **first** record for each `id` with all fields and key order preserved verbatim while dropping later duplicates.
- Sorts surviving unique records in ascending numeric `id` order using direct numeric comparisons (`a.id < b.id ? -1 : a.id > b.id ? 1 : 0`), handling negative integers and extreme safe integers (`Number.MIN_SAFE_INTEGER` to `Number.MAX_SAFE_INTEGER`) without subtraction overflow or lexicographic coercion.
- Handles empty arrays (`[]` -> `[]`) and writes only the resulting JSON array to `stdout` with no extra noise.
- Uses only Node.js built-ins and works in both CommonJS and ES Module contexts.

## Complexity

- **Time:** $O(n + k \log k)$, where $n$ is the input record count and $k \le n$ is the number of unique `id`s.
- **Space:** $O(n)$ to hold the parsed input and deduplicated `Map`.

## Run & Test

Generate the entry artifact locally:

```bash
OUTPUT_PATH=./entry.txt node main.ts
```

Run the generated program against sample input:

```bash
echo '[{"id":10,"v":"a"},{"id":-2,"v":"b"},{"id":10,"v":"dup","extra":1},{"id":2,"v":"c"}]' | node ./entry.txt
# [{"id":-2,"v":"b"},{"id":2,"v":"c"},{"id":10,"v":"a"}]
```
