---
title: The cache that lied to me
description: Stale data, a missing invalidation, and what I check now.
date: 2026-11-30
tags: [caching]
---

A page showed yesterday's price for an hour. The database was right; the cache was not.

## What went wrong

The write path updated the row but never touched the cached copy, so readers kept getting the old value until it expired.

## What I check now

- Every cache write has a named owner of its invalidation.
- Every cached value has a time limit, even if I think it never changes.
