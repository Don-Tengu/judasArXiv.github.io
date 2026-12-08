---
title: "Commutative Ring"
type: note
updated: 2026-12-05
sources: []
---

# Commutative Ring

A **commutative ring** is a [[ring]] whose multiplication is **commutative**.

## Definition

A [[ring]] $(R, +, \cdot, 0, 1)$ is a **commutative ring** if:

$$
\forall a, b \in R,\quad a \cdot b = b \cdot a
$$

When multiplication is commutative, left distributivity $a \cdot (b + c) = a \cdot b + a \cdot c$ automatically implies right distributivity:

$$
(b + c) \cdot a = a \cdot (b + c) = a \cdot b + a \cdot c = b \cdot a + c \cdot a
$$

## Examples

- **Integers $(\mathbb{Z}, +, \cdot, 0, 1)$:** Multiplication satisfies $a \cdot b = b \cdot a$.
- **Rational and real numbers $(\mathbb{Q}, +, \cdot, 0, 1)$ and $(\mathbb{R}, +, \cdot, 0, 1)$:** Standard number systems under ordinary addition and multiplication.
- **[[integers-modulo-n|Integers modulo]] $n$, $(\mathbb{Z}/n\mathbb{Z}, +, \cdot, 0, 1)$:** Multiplication modulo $n$ is commutative ($ab \equiv ba \pmod{n}$).
- **Polynomials $\mathbb{R}[x]$:** Polynomials with real coefficients under polynomial addition and multiplication.
