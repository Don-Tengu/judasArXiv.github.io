---
title: "Monoid"
type: note
updated: 2026-12-04
sources: []
---

# Monoid

A **monoid** is a [[semigroup]] equipped with a distinguished **identity element** (neutral element).

## Definition

A **monoid** is an [[algebraic-structure]] $(M, \cdot, e)$ consisting of a set $M$, a binary operation $\cdot : M \times M \to M$, and an element $e \in M$ satisfying:

1. **Closure:** $\forall a, b \in M,\; a \cdot b \in M$.
2. **Associativity:** $\forall a, b, c \in M,\; (a \cdot b) \cdot c = a \cdot (b \cdot c)$.
3. **Identity:** $\exists e \in M$ such that $\forall a \in M,\; e \cdot a = a \cdot e = a$.

The identity element $e$ is unique: if $e'$ also satisfies the identity rule, then $e = e \cdot e' = e'$.

## Examples

- **Non-negative integers under addition $(\mathbb{N}, +, 0)$:** With $\mathbb{N} = \{0, 1, 2, \dots\}$, addition is associative and $0$ is the identity ($a + 0 = 0 + a = a$).
- **Integers under multiplication $(\mathbb{Z}, \cdot, 1)$:** Multiplication is associative and $1$ is the identity ($a \cdot 1 = 1 \cdot a = a$).
- **Text strings under concatenation:** All strings (including the empty string `""`) under joining, where `""` is the identity (`"" + "abc" = "abc" + "" = "abc"`).
- **Non-negative integers under $\max$ $(\mathbb{N}, \max, 0)$:** Taking the maximum is associative and $0$ is the identity ($\max(a, 0) = \max(0, a) = a$).
