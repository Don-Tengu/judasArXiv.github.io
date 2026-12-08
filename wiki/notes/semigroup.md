---
title: "Semigroup"
type: note
updated: 2026-12-04
sources: []
---

# Semigroup

A **semigroup** is a [[magma]] whose binary operation is **associative**.

## Definition

A **semigroup** is an [[algebraic-structure]] $(S, \cdot)$ consisting of a set $S$ and a binary operation $\cdot : S \times S \to S$ satisfying:

1. **Closure:** $\forall a, b \in S,\; a \cdot b \in S$.
2. **Associativity:** $\forall a, b, c \in S,\; (a \cdot b) \cdot c = a \cdot (b \cdot c)$.

Associativity means the grouping of parentheses does not matter when combining three or more elements: $a \cdot b \cdot c$ has a single unambiguous value.

## Examples

- **Positive integers under addition $(\mathbb{Z}_{>0}, +)$:** Adding positive integers stays in $\mathbb{Z}_{>0}$ and is associative, e.g., $(1 + 2) + 3 = 1 + (2 + 3)$, with no identity element since $0 \notin \mathbb{Z}_{>0}$.
- **Even integers under multiplication $(2\mathbb{Z}, \cdot)$:** Multiplying two even integers gives an even integer and is associative, with no identity element since $1 \notin 2\mathbb{Z}$.
- **Non-empty text strings under concatenation:** Joining non-empty strings is closed and associative—`("a" + "b") + "c" = "a" + ("b" + "c") = "abc"`—with no identity when the empty string is excluded.
