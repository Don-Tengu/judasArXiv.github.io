---
title: "Magma (Groupoid)"
type: note
updated: 2026-12-04
sources: []
---

# Magma (Groupoid)

A **magma** (also called a **groupoid**) is the simplest [[algebraic-structure]] with one binary operation, requiring nothing beyond closure.

## Definition

A **magma** is a pair $(M, \cdot)$ consisting of a set $M$ and a binary operation $\cdot : M \times M \to M$ satisfying:

1. **Closure:** $\forall a, b \in M,\; a \cdot b \in M$.

No further rules—such as associativity, an identity element, or inverses—are required.

## Examples

- **Integers under subtraction $(\mathbb{Z}, -)$:** Subtracting two integers always gives an integer, though subtraction is not associative: $(5 - 3) - 1 = 1 \neq 3 = 5 - (3 - 1)$.
- **Positive integers under exponentiation $(\mathbb{Z}_{>0}, \uparrow)$:** Computing $a \uparrow b = a^b$ always yields a positive integer, and is not associative: $(2^2)^3 = 64 \neq 256 = 2^{(2^3)}$.
- **Rational numbers under averaging $(\mathbb{Q}, \oplus)$:** The average $a \oplus b = \frac{a + b}{2}$ of two rational numbers is rational, and is not associative: $(0 \oplus 2) \oplus 4 = 2.5 \neq 1.5 = 0 \oplus (2 \oplus 4)$.
