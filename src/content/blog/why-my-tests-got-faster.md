---
title: Why my tests got faster when I deleted some
description: A short note on overlap, confidence and the cost of a slow suite.
date: 2026-12-18
tags: [testing, ci]
---

My test suite took nine minutes. I kept adding to it and never asked what each test was buying me.

## Finding the overlap

Three end-to-end tests walked the same login path. One was enough; the edge cases belonged in `auth.test.ts`, where they run in milliseconds.

```ts
test('rejects an expired token', () => {
  const token = makeToken({ expiresIn: -1 });
  expect(() => verify(token)).toThrow('expired');
});
```

> A test earns its place by failing for a reason nothing else would catch.

## What I do now

- Check the cheapest level that can catch the bug.
- Keep a few end-to-end tests for the paths that pay the bills.
- Time the suite in CI and notice when it creeps up.
